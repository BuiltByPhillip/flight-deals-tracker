import {createTRPCRouter, publicProcedure} from "~/server/api/trpc/trpc";
import {
    type CreateFlightTrackerDto,
    createFlightTrackerSchema,
    type FlightTrackerDTO
} from "~/server/dto/flightTrackers";
import {insertFlightTracker} from "~/server/services/flighttrackers/insert";
import {TRPCError} from "@trpc/server";
import {getFlightTrackersForUser, getFlightTrackerCardsForUser} from "~/server/services/flighttrackers/query";
import {dtoToCard} from "~/lib/mappers/flightTrackers";
import type {Card} from "~/server/dto/card";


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

            return cardData.map(data =>
                dtoToCard(
                    data.flightTracker,
                    data.departureMunicipality,
                    data.destinationMunicipality,
                    data.destinationImage,
                    data.shortLink
                )
            );
        })
});