import { db } from "~/server/db";
import { flight_trackers } from "~/server/db/schema/flight_trackers";
import type {CreateFlightTrackerDto} from "~/server/dto/flightTrackers";
import { mapDtoToInsert } from "~/server/mappers/flightTrackers";

export async function insertFlightTracker(dto: CreateFlightTrackerDto, userId: string) {
    const data = mapDtoToInsert(dto, userId);
    await db
        .insert(flight_trackers)
        .values(data);
}
