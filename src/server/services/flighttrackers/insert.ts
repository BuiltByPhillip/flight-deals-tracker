import { db } from "~/server/db";
import { flight_trackers } from "~/server/db/schema/flight_trackers";
import type {CreateFlightTrackerDto} from "~/server/dto/flightTrackers";
import { mapDtoToInsert } from "~/server/mappers/flightTrackers";
import {sql} from "drizzle-orm";

export async function insertFlightTracker(dto: CreateFlightTrackerDto, userId: string) {
    const data = mapDtoToInsert(dto, userId);
    console.log("INSERT DATA", data);

    const before = await db.execute(sql`SELECT COUNT(*)::int AS n FROM flight_trackers;`);
    console.log("COUNT BEFORE", before);

    const inserted = await db.insert(flight_trackers).values(data).returning(); // <—
    console.log("INSERTED ROWS", inserted.length, inserted);

    const after = await db.execute(sql`SELECT COUNT(*)::int AS n FROM flight_trackers;`);
    console.log("COUNT AFTER", after);

    return inserted[0];
}
