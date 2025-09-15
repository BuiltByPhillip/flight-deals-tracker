import {Router} from "next/router";
import {createTRPCRouter, publicProcedure} from "~/server/api/trpc/trpc";
import type {FlightTrackerDTO} from "~/server/dto/flightTrackers";
import {TRPCError} from "@trpc/server";
import {getFlightTrackersForUser, getMunicipalities} from "~/server/services/flighttrackers/query";
import {MunicipalityDTO} from "~/server/dto/municipalities";


export const municipalityRouter = createTRPCRouter({
    getAll: publicProcedure
        .query(async ({ ctx }): Promise<MunicipalityDTO[]> => {
            if (!ctx.userID) throw new TRPCError({ code: "UNAUTHORIZED" })

            // Currently this just returns everything, because there are no filters set
            return await getMunicipalities();
        })
})