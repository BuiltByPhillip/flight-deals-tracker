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
        cheapestFlightLayovers: z.number(),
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
              const cheapestFlightLayovers = fallbackFlights[0]!.stopovers;

              return {
                success: true,
                data: fallbackFlights,
                cheapestPrice: cheapestWithStopovers,
                currency: fallbackData.currency,
                fallbackInfo: {
                  noDirectFlights: true,
                  minStopovers,
                  cheapestWithStopovers,
                  cheapestFlightLayovers,
                },
              };
            }
          }
        }

        const cheapestPrice = flights.length > 0 ? flights[0]?.price : undefined;
        const minStopovers = flights.length > 0 ? Math.min(...flights.map(f => f.stopovers)) : input.maxStopovers;
        const cheapestFlightLayovers = flights.length > 0 ? flights[0]?.stopovers ?? 0 : 0;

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
            cheapestFlightLayovers,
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
        cheapestFlightLayovers: z.number(),
      }).optional(),
      criteriaSpecificPrice: z.object({
        price: z.number(),
        currency: z.string(),
        deepLink: z.string(),
        layovers: z.number(),
      }).optional(),
      allFlights: z.array(z.object({
        price: z.number(),
        deepLink: z.string(),
        layovers: z.number(),
      })).optional(),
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
          max_stopovers: "5", // Search with max layovers to get all options
          limit: "100", // Get multiple flights to analyze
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

        if (!data.data || data.data.length === 0) {
          return {
            success: false,
            error: "No flights found",
          };
        }

        // Process all flights to calculate their layovers and find minimum
        const flightsWithLayovers = data.data.map(flight => {
          let layovers = 0;
          if (input.flightType === "round" && flight.route.length > 1) {
            const totalSegments = flight.route.length;
            const outboundSegments = Math.ceil(totalSegments / 2);
            const returnSegments = totalSegments - outboundSegments;
            const outboundStopovers = Math.max(0, outboundSegments - 1);
            const returnStopovers = Math.max(0, returnSegments - 1);
            layovers = Math.max(outboundStopovers, returnStopovers);
          } else {
            layovers = Math.max(0, flight.route.length - 1);
          }
          return { ...flight, layovers };
        });

        // Get the cheapest flight (first one, since already sorted by price)
        const cheapestFlight = flightsWithLayovers[0]!;

        // Find the true minimum layovers available across all flights
        const actualMinStopovers = Math.min(...flightsWithLayovers.map(f => f.layovers));

        // Find the cheapest flight that matches the user's layover criteria
        const originalUserMaxStopovers = input.originalUserMaxStopovers ?? input.maxStopovers;
        const criteriaMatchingFlights = flightsWithLayovers.filter(f => f.layovers <= originalUserMaxStopovers);
        const cheapestForCriteria = criteriaMatchingFlights.length > 0 ? criteriaMatchingFlights[0] : null;

        // Check if user's current layover setting is lower than what's available for the route
        const userNeedsMoreLayovers = originalUserMaxStopovers < actualMinStopovers;

        // Determine if we should show the criteria-specific price (only if different from absolute cheapest)
        const shouldShowCriteriaPrice = cheapestForCriteria &&
          (cheapestForCriteria.price !== cheapestFlight.price ||
           cheapestForCriteria.layovers !== cheapestFlight.layovers);

        return {
          success: true,
          price: cheapestFlight.price,
          currency: data.currency,
          deepLink: cheapestFlight.deep_link,
          fallbackInfo: {
            noDirectFlights: userNeedsMoreLayovers, // Show button when user needs to increase layovers
            minStopovers: actualMinStopovers, // This is the actual minimum layovers available for the route
            cheapestWithStopovers: cheapestFlight.price,
            cheapestFlightLayovers: cheapestFlight.layovers, // Layovers for the cheapest flight specifically
          },
          criteriaSpecificPrice: shouldShowCriteriaPrice ? {
            price: cheapestForCriteria.price,
            currency: data.currency,
            deepLink: cheapestForCriteria.deep_link,
            layovers: cheapestForCriteria.layovers,
          } : undefined,
          allFlights: flightsWithLayovers.map(flight => ({
            price: flight.price,
            deepLink: flight.deep_link,
            layovers: flight.layovers,
          })),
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