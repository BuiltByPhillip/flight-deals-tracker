import { db } from "~/server/db";
import { flight_trackers } from "~/server/db/schema/flight_trackers";
import { eq } from "drizzle-orm";
import type {CreateFlightTrackerDto, FlightTrackerDTO} from "~/server/dto/flightTrackers";
import { toFlightTrackerDTO } from "~/server/mappers/flightTrackers";
import type {MunicipalityDTO} from "~/server/dto/municipality";
import {toMunicipalityDTO} from "~/server/mappers/municipality";
import {municipalities} from "~/server/db/schema/municipalities";


export async function getFlightTrackersForUser(userID: string) : Promise<FlightTrackerDTO[]> {
    const rows = await db
        .select()
        .from(flight_trackers)
        .where(eq(flight_trackers.user_id, userID));

    return rows.map(toFlightTrackerDTO);
}

export async function getMunicipality(): Promise<MunicipalityDTO[]> {
    const rows = await db
        .select()
        .from(municipalities);

    return rows.map(toMunicipalityDTO);
}