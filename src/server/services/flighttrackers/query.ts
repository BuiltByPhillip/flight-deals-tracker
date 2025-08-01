import { db } from "~/server/db";
import { flight_trackers } from "~/server/db/schema/flight_trackers";
import { eq } from "drizzle-orm";
import type {CreateFlightTrackerDto, FlightTrackerDto} from "~/server/dto/flightTrackers";


export async function getFlightTrackersForUser(userID: string) : Promise<FlightTrackerDto[]> {
    const rows = await db
        .select()
        .from(flight_trackers)
        .where(eq(flight_trackers.user_id, userID));

    return rows.map((row): FlightTrackerDto => ({
        id: row.id,
        flyFrom: row.fly_from,
        flyTo: row.fly_to,
        startDate: row.start_date.toISOString(),
        endDate: row.end_date.toISOString(),
        price: row.price,
        adults: row.adults,
        children: row.children,
        layover: row.layovers,
        currency: row.currency,
        tripTypeId: row.trip_type_id,
        ticketClassId: row.ticket_class_id,

    }));
}