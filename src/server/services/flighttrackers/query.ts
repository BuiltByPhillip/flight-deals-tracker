import { db } from "~/server/db";
import { flight_trackers } from "~/server/db/schema/flight_trackers";
import { eq } from "drizzle-orm";
import type {CreateFlightTrackerDto, FlightTrackerDTO} from "~/server/dto/flightTrackers";
import { toFlightTrackerDTO } from "~/server/mappers/flightTrackers";
import type {MunicipalityDTO} from "~/server/dto/municipalities";
import {toMunicipalityDTO} from "~/server/mappers/municipalities";
import {municipalities} from "~/server/db/schema/municipalities";
import {airports} from "~/server/db/schema/airports";
import type {AirportDTO} from "~/server/dto/airports";
import {toAirportDTO} from "~/server/mappers/airports";
import type {DestinationImageDTO} from "~/server/dto/destination_images";
import {destination_images} from "~/server/db/schema/destination_images";
import {toDestinationImageDTO} from "~/server/mappers/destination_images";


export async function getFlightTrackersForUser(userID: string) : Promise<FlightTrackerDTO[]> {
    const rows = await db
        .select()
        .from(flight_trackers)
        .where(eq(flight_trackers.user_id, userID));

    return rows.map(toFlightTrackerDTO);
}

export async function getMunicipalities(): Promise<MunicipalityDTO[]> {
    const rows = await db
        .select()
        .from(municipalities);

    return rows.map(toMunicipalityDTO);
}

export async function getAirports(): Promise<AirportDTO[]> {
    const rows = await db
        .select()
        .from(airports);

    return rows.map(toAirportDTO);
}

export async function getDestinationImages(): Promise<DestinationImageDTO[]> {
    const rows = await db.select().from(destination_images)

    return rows.map(toDestinationImageDTO);
}