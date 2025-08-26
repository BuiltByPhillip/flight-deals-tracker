import { db } from "~/server/db";
import { flight_trackers } from "~/server/db/schema/flight_trackers";
import type {CreateFlightTrackerDto} from "~/server/dto/flightTrackers";
import { mapDtoToInsert } from "~/server/mappers/flightTrackers";
import {sql} from "drizzle-orm";

export async function insertFlightTracker(dto: CreateFlightTrackerDto, userId: string) {
    const data = mapDtoToInsert(dto, userId);

    const inserted = await db.insert(flight_trackers).values(data).returning(); // <—

    return inserted[0];
}
