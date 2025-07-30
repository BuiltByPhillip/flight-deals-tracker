import {createTRPCRouter, publicProcedure} from "~/server/api/trpc/trpc";
import {createFlightTrackerSchema} from "~/server/dto/flightTrackers";
import {insertFlightTracker} from "~/server/services/flighttrackers/insert";
import {TRPCError} from "@trpc/server";


export const flightTrackersRouter = createTRPCRouter({
    create: publicProcedure
        .input(createFlightTrackerSchema)
        .mutation(async ({ input, ctx}) => {
            if (!ctx.userID) throw new TRPCError({ code: "UNAUTHORIZED" })

            await insertFlightTracker(input, ctx.userID);
            return { success: true }
        })
})