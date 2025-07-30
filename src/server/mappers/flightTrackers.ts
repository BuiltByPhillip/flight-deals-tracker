import type {CreateFlightTrackerDto} from "~/server/dto/flightTrackers";
import { sql } from "drizzle-orm";
import type {NewFlightTracker} from "~/server/types/flight_trackers";

export function mapDtoToInsert(
    dto: CreateFlightTrackerDto,
    userId: string
): NewFlightTracker {
    return {
        user_id: userId,
        fly_from: dto.flyFrom,
        fly_to: dto.flyTo,
        start_date: new Date(dto.startDate),
        end_date: new Date(dto.endDate),
        price: dto.price,
        adults: dto.adults,
        children: dto.children,
        layovers: dto.layover,
        currency: dto.currency,
        trip_type_id: dto.tripTypeId,
        ticket_class_id: dto.ticketClassId,
    };
}
