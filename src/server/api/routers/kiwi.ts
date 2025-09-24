import { z } from "zod";
import { createTRPCRouter, publicProcedure, protectedProcedure } from "~/server/api/trpc/trpc";

// Schema for Kiwi flight search request
const kiwiSearchSchema = z.object({
  flyFrom: z.string().min(3, "Departure airport code required"),
  flyTo: z.string().min(3, "Arrival airport code required"),
  dateFrom: z.string().datetime("Invalid departure date"),
  dateTo: z.string().datetime("Invalid return date").optional(),
  adults: z.number().min(1).max(9).default(1),
  children: z.number().min(0).max(9).default(0),
  currency: z.string().length(3).default("EUR"),
  flightType: z.enum(["round", "oneway"]).default("round"),
  maxStopovers: z.number().min(0).max(5).default(0),
  originalUserMaxStopovers: z.number().min(0).max(5).optional(),
});

// Schema for simplified flight result
const flightResultSchema = z.object({
  id: z.string(),
  price: z.number(),
  currency: z.string(),
  departure: z.object({
    time: z.string(),
    airport: z.string(),
  }),
  arrival: z.object({
    time: z.string(),
    airport: z.string(),
  }),
  duration: z.number(),
  deepLink: z.string(),
  stopovers: z.number(),
});

export const kiwiRouter = createTRPCRouter({
  searchFlights: protectedProcedure
    .input(kiwiSearchSchema)
    .output(z.object({
      success: z.boolean(),
      data: z.array(flightResultSchema).optional(),
      cheapestPrice: z.number().optional(),
      currency: z.string().optional(),
      error: z.string().optional(),
      fallbackInfo: z.object({
        noDirectFlights: z.boolean(),
        minStopovers: z.number(),
        cheapestWithStopovers: z.number(),
      }).optional(),
    }))
    .query(async ({ input }) => {
      try {
        // Check if Kiwi API key is configured
        const apiKey = process.env.KIWI_TEQUILA_API_KEY;
        if (!apiKey) {
          return {
            success: false,
            error: "Kiwi API key not configured",
          };
        }

        // Convert ISO dates to DD/MM/YYYY format that Kiwi expects
        const formatDateForKiwi = (isoDate: string) => {
          const date = new Date(isoDate);
          const day = date.getDate().toString().padStart(2, '0');
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const year = date.getFullYear().toString();
          return `${day}/${month}/${year}`;
        };

        // Build base search parameters
        const searchParams = new URLSearchParams({
          fly_from: input.flyFrom,
          fly_to: input.flyTo,
          date_from: formatDateForKiwi(input.dateFrom),
          date_to: formatDateForKiwi(input.dateFrom), // Same day for outbound
          adults: input.adults.toString(),
          children: input.children.toString(),
          curr: input.currency,
          max_stopovers: input.maxStopovers.toString(),
          limit: "10", // Limit results for performance
          sort: "price", // Sort by price to get cheapest first
        });

        // For roundtrip flights, add return flight parameters
        if (input.flightType === "round" && input.dateTo) {
          searchParams.append("return_from", formatDateForKiwi(input.dateTo));
          searchParams.append("return_to", formatDateForKiwi(input.dateTo)); // Same day for return
        }

        // Make API request to Kiwi Tequila
        const response = await fetch(
          `https://tequila-api.kiwi.com/search?${searchParams.toString()}`,
          {
            headers: {
              "Accept": "application/json",
              "apikey": apiKey,
            },
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Kiwi API error:", {
            status: response.status,
            statusText: response.statusText,
            url: `https://tequila-api.kiwi.com/search?${searchParams.toString()}`,
            response: errorText
          });
          return {
            success: false,
            error: `API request failed: ${response.status} - ${errorText}`,
          };
        }

        const data = await response.json() as {
          data: Array<{
            id: string;
            price: number;
            currency: string;
            route: Array<{
              utc_departure: string;
              utc_arrival: string;
              flyFrom: string;
              flyTo: string;
            }>;
            duration: {
              total: number;
            };
            deep_link: string;
          }>;
          currency: string;
        };

        // Transform the response to our schema
        const flights = data.data?.map(flight => {
          // For round-trip flights, calculate max stopovers per direction
          // The route contains all segments for both outbound and return
          let maxStopovers = 0;

          if (input.flightType === "round" && flight.route.length > 1) {
            // For round-trip, we need to find the split between outbound and return
            // This is a simplified approach - in reality, we'd need more sophisticated logic
            // to properly identify the split, but this should work for most cases
            const totalSegments = flight.route.length;

            // Assume roughly equal split for outbound/return (this is an approximation)
            const outboundSegments = Math.ceil(totalSegments / 2);
            const returnSegments = totalSegments - outboundSegments;

            // Calculate stopovers per direction (segments - 1)
            const outboundStopovers = Math.max(0, outboundSegments - 1);
            const returnStopovers = Math.max(0, returnSegments - 1);

            maxStopovers = Math.max(outboundStopovers, returnStopovers);
          } else {
            // One-way flight or single segment
            maxStopovers = Math.max(0, flight.route.length - 1);
          }

          return {
            id: flight.id,
            price: flight.price,
            currency: flight.currency,
            departure: {
              time: flight.route[0]?.utc_departure ?? "",
              airport: flight.route[0]?.flyFrom ?? "",
            },
            arrival: {
              time: flight.route[flight.route.length - 1]?.utc_arrival ?? "",
              airport: flight.route[flight.route.length - 1]?.flyTo ?? "",
            },
            duration: flight.duration.total,
            deepLink: flight.deep_link,
            stopovers: maxStopovers,
          };
        }) ?? [];

        // If no flights found and user requested direct flights, try with stopovers
        if (flights.length === 0 && input.maxStopovers === 0) {
          console.log("No direct flights found, searching with stopovers...");

          // Create new search params without stopover constraint
          const fallbackParams = new URLSearchParams({
            fly_from: input.flyFrom,
            fly_to: input.flyTo,
            date_from: formatDateForKiwi(input.dateFrom),
            date_to: formatDateForKiwi(input.dateFrom), // Same day for outbound
            adults: input.adults.toString(),
            children: input.children.toString(),
            curr: input.currency,
            max_stopovers: "3", // Allow up to 3 stopovers
            limit: "10",
            sort: "price",
          });

          if (input.flightType === "round" && input.dateTo) {
            fallbackParams.append("return_from", formatDateForKiwi(input.dateTo));
            fallbackParams.append("return_to", formatDateForKiwi(input.dateTo)); // Same day for return
          }

          const fallbackResponse = await fetch(
            `https://tequila-api.kiwi.com/search?${fallbackParams.toString()}`,
            {
              headers: {
                "Accept": "application/json",
                "apikey": apiKey,
              },
            }
          );

          if (fallbackResponse.ok) {
            const fallbackData = await fallbackResponse.json() as typeof data;
            const fallbackFlights = fallbackData.data?.map(flight => {
              // Apply the same stopover calculation logic for fallback flights
              let maxStopovers = 0;

              if (input.flightType === "round" && flight.route.length > 1) {
                const totalSegments = flight.route.length;
                const outboundSegments = Math.ceil(totalSegments / 2);
                const returnSegments = totalSegments - outboundSegments;
                const outboundStopovers = Math.max(0, outboundSegments - 1);
                const returnStopovers = Math.max(0, returnSegments - 1);
                maxStopovers = Math.max(outboundStopovers, returnStopovers);
              } else {
                maxStopovers = Math.max(0, flight.route.length - 1);
              }

              return {
                id: flight.id,
                price: flight.price,
                currency: flight.currency,
                departure: {
                  time: flight.route[0]?.utc_departure ?? "",
                  airport: flight.route[0]?.flyFrom ?? "",
                },
                arrival: {
                  time: flight.route[flight.route.length - 1]?.utc_arrival ?? "",
                  airport: flight.route[flight.route.length - 1]?.flyTo ?? "",
                },
                duration: flight.duration.total,
                deepLink: flight.deep_link,
                stopovers: maxStopovers,
              };
            }) ?? [];

            if (fallbackFlights.length > 0) {
              // Sort by stopovers, then by price
              fallbackFlights.sort((a, b) => {
                if (a.stopovers !== b.stopovers) {
                  return a.stopovers - b.stopovers;
                }
                return a.price - b.price;
              });

              const minStopovers = fallbackFlights[0]!.stopovers;
              const cheapestWithStopovers = fallbackFlights[0]!.price;

              return {
                success: true,
                data: fallbackFlights,
                cheapestPrice: cheapestWithStopovers,
                currency: fallbackData.currency,
                fallbackInfo: {
                  noDirectFlights: true,
                  minStopovers,
                  cheapestWithStopovers,
                },
              };
            }
          }
        }

        const cheapestPrice = flights.length > 0 ? flights[0]?.price : undefined;
        const minStopovers = flights.length > 0 ? Math.min(...flights.map(f => f.stopovers)) : input.maxStopovers;

        // Check if user originally requested direct flights but none are available
        const originalUserMaxStopovers = input.originalUserMaxStopovers ?? input.maxStopovers;
        const userRequestedDirectFlights = originalUserMaxStopovers === 0;
        const hasDirectFlights = flights.some(f => f.stopovers === 0);
        const noDirectFlights = userRequestedDirectFlights && !hasDirectFlights && flights.length > 0;

        return {
          success: true,
          data: flights,
          cheapestPrice,
          currency: data.currency,
          fallbackInfo: {
            noDirectFlights,
            minStopovers,
            cheapestWithStopovers: cheapestPrice || 0,
          },
        };

      } catch (error) {
        console.error("Kiwi flight search error:", error);
        return {
          success: false,
          error: error instanceof Error ? error.message : "Unknown error occurred",
        };
      }
    }),

  // Separate procedure to get just the cheapest price quickly
  getCheapestPrice: protectedProcedure
    .input(kiwiSearchSchema)
    .output(z.object({
      success: z.boolean(),
      price: z.number().optional(),
      currency: z.string().optional(),
      deepLink: z.string().optional(),
      error: z.string().optional(),
      fallbackInfo: z.object({
        noDirectFlights: z.boolean(),
        minStopovers: z.number(),
        cheapestWithStopovers: z.number(),
      }).optional(),
    }))
    .mutation(async ({ input }) => {
      try {
        const apiKey = process.env.KIWI_TEQUILA_API_KEY;
        if (!apiKey) {
          return {
            success: false,
            error: "Kiwi API key not configured",
          };
        }

        // Convert ISO dates to DD/MM/YYYY format that Kiwi expects
        const formatDateForKiwi = (isoDate: string) => {
          const date = new Date(isoDate);
          const day = date.getDate().toString().padStart(2, '0');
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const year = date.getFullYear().toString();
          return `${day}/${month}/${year}`;
        };

        const searchParams = new URLSearchParams({
          fly_from: input.flyFrom,
          fly_to: input.flyTo,
          date_from: formatDateForKiwi(input.dateFrom),
          date_to: formatDateForKiwi(input.dateFrom), // Same day for outbound
          adults: input.adults.toString(),
          children: input.children.toString(),
          curr: input.currency,
          max_stopovers: input.maxStopovers.toString(),
          limit: "1", // Only get the cheapest
          sort: "price",
        });

        // For roundtrip flights, add return flight parameters
        if (input.flightType === "round" && input.dateTo) {
          searchParams.append("return_from", formatDateForKiwi(input.dateTo));
          searchParams.append("return_to", formatDateForKiwi(input.dateTo)); // Same day for return
        }

        const response = await fetch(
          `https://tequila-api.kiwi.com/search?${searchParams.toString()}`,
          {
            headers: {
              "Accept": "application/json",
              "apikey": apiKey,
            },
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Kiwi API error (getCheapestPrice):", {
            status: response.status,
            statusText: response.statusText,
            url: `https://tequila-api.kiwi.com/search?${searchParams.toString()}`,
            response: errorText
          });
          return {
            success: false,
            error: `API request failed: ${response.status} - ${errorText}`,
          };
        }

        const data = await response.json() as {
          data: Array<{
            price: number;
            deep_link: string;
            route: Array<{
              utc_departure: string;
              utc_arrival: string;
              flyFrom: string;
              flyTo: string;
            }>;
          }>;
          currency: string;
        };


        const cheapestFlight = data.data?.[0];

        // If no flights found and user requested direct flights, try with stopovers
        if (!cheapestFlight && input.maxStopovers === 0) {
          console.log("No direct flights found for price check, searching with stopovers...");

          // Create fallback search
          const fallbackParams = new URLSearchParams({
            fly_from: input.flyFrom,
            fly_to: input.flyTo,
            date_from: formatDateForKiwi(input.dateFrom),
            date_to: formatDateForKiwi(input.dateFrom), // Same day for outbound
            adults: input.adults.toString(),
            children: input.children.toString(),
            curr: input.currency,
            max_stopovers: "3",
            limit: "1",
            sort: "price",
          });

          if (input.flightType === "round" && input.dateTo) {
            fallbackParams.append("return_from", formatDateForKiwi(input.dateTo));
            fallbackParams.append("return_to", formatDateForKiwi(input.dateTo)); // Same day for return
          }

          const fallbackResponse = await fetch(
            `https://tequila-api.kiwi.com/search?${fallbackParams.toString()}`,
            {
              headers: {
                "Accept": "application/json",
                "apikey": apiKey,
              },
            }
          );

          if (fallbackResponse.ok) {
            const fallbackData = await fallbackResponse.json() as typeof data;
            const cheapestWithStopovers = fallbackData.data?.[0];

            if (cheapestWithStopovers) {
              // Calculate stopovers correctly for round-trip flights
              let minStopovers = 0;
              if (input.flightType === "round" && cheapestWithStopovers.route.length > 1) {
                const totalSegments = cheapestWithStopovers.route.length;
                const outboundSegments = Math.ceil(totalSegments / 2);
                const returnSegments = totalSegments - outboundSegments;
                const outboundStopovers = Math.max(0, outboundSegments - 1);
                const returnStopovers = Math.max(0, returnSegments - 1);
                minStopovers = Math.max(outboundStopovers, returnStopovers);
              } else {
                minStopovers = Math.max(0, cheapestWithStopovers.route.length - 1);
              }

              return {
                success: true,
                price: cheapestWithStopovers.price,
                currency: fallbackData.currency,
                deepLink: cheapestWithStopovers.deep_link,
                fallbackInfo: {
                  noDirectFlights: true,
                  minStopovers,
                  cheapestWithStopovers: cheapestWithStopovers.price,
                },
              };
            }
          }
        }

        // Calculate stopovers correctly for round-trip flights
        let minStopovers = input.maxStopovers;
        if (cheapestFlight) {
          if (input.flightType === "round" && cheapestFlight.route.length > 1) {
            const totalSegments = cheapestFlight.route.length;
            const outboundSegments = Math.ceil(totalSegments / 2);
            const returnSegments = totalSegments - outboundSegments;
            const outboundStopovers = Math.max(0, outboundSegments - 1);
            const returnStopovers = Math.max(0, returnSegments - 1);
            minStopovers = Math.max(outboundStopovers, returnStopovers);
          } else {
            minStopovers = Math.max(0, cheapestFlight.route.length - 1);
          }
        }

        // Check if user originally requested direct flights but cheapest flight has stopovers
        const originalUserMaxStopovers = input.originalUserMaxStopovers ?? input.maxStopovers;
        const userRequestedDirectFlights = originalUserMaxStopovers === 0;
        const cheapestIsDirectFlight = cheapestFlight && cheapestFlight.route.length === 1;
        const noDirectFlights = userRequestedDirectFlights && !cheapestIsDirectFlight && !!cheapestFlight;

        return {
          success: true,
          price: cheapestFlight?.price,
          currency: data.currency,
          deepLink: cheapestFlight?.deep_link,
          fallbackInfo: cheapestFlight ? {
            noDirectFlights,
            minStopovers,
            cheapestWithStopovers: cheapestFlight.price,
          } : undefined,
        };

      } catch (error) {
        console.error("Kiwi cheapest price error:", error);
        return {
          success: false,
          error: error instanceof Error ? error.message : "Unknown error occurred",
        };
      }
    }),
});