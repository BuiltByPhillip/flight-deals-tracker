import {createTRPCRouter, publicProcedure} from "~/server/api/trpc/trpc";
import {
    type CreateFlightTrackerDto,
    createFlightTrackerSchema,
    type FlightTrackerDTO
} from "~/server/dto/flightTrackers";
import {insertFlightTracker} from "~/server/services/flighttrackers/insert";
import {TRPCError} from "@trpc/server";
import {getFlightTrackersForUser, getFlightTrackerCardsForUser} from "~/server/services/flighttrackers/query";
import {deleteFlightTracker} from "~/server/services/flighttrackers/delete";
import {z} from "zod";
import {dtoToCard} from "~/lib/mappers/flightTrackers";
import type {Card} from "~/server/dto/card";
import { getCityImage } from "~/server/api/images";


export const flightTrackersRouter = createTRPCRouter({
    create: publicProcedure
        .input(createFlightTrackerSchema)
        .mutation(async ({ input, ctx}) => {
            if (!ctx.userID) throw new TRPCError({ code: "UNAUTHORIZED" })

            await insertFlightTracker(input, ctx.userID);
            return { success: true }
        }),
    getAll: publicProcedure
        .query(async ({ ctx }): Promise<FlightTrackerDTO[]> => {
            if (!ctx.userID) throw new TRPCError({ code: "UNAUTHORIZED" })

            return await getFlightTrackersForUser(ctx.userID)
        }),
    getCards: publicProcedure
        .query(async ({ ctx }): Promise<Card[]> => {
            if (!ctx.userID) throw new TRPCError({ code: "UNAUTHORIZED" })

            const cardData = await getFlightTrackerCardsForUser(ctx.userID);

            return await Promise.all(cardData.map(async (data) => {
                // If no existing image, fetch from Unsplash
                let imageUrl = data.destinationImage?.url;

                if (!imageUrl) {
                    try {
                        const unsplashImage = await getCityImage(
                            data.destinationMunicipality.name,
                            data.destinationMunicipality.isoCountry
                        );
                        imageUrl = unsplashImage?.url || '/default-city-image.jpg';
                    } catch (error) {
                        console.error('Failed to fetch Unsplash image:', error);
                        imageUrl = '/default-city-image.jpg'; // fallback
                    }
                }

                return dtoToCard(
                    data.flightTracker,
                    data.departureMunicipality,
                    data.destinationMunicipality,
                    { ...data.destinationImage, url: imageUrl }, // Override with new URL
                    data.shortLink
                );
            }));
        }),
    delete: publicProcedure
        .input(z.object({ id: z.string() }))
        .mutation(async ({ input, ctx }) => {
            if (!ctx.userID) throw new TRPCError({ code: "UNAUTHORIZED" })

            await deleteFlightTracker(input.id, ctx.userID);
            return { success: true }
        })
});