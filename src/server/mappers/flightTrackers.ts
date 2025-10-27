import {type CreateFlightTrackerDto, type FlightTrackerDTO} from "~/server/dto/flightTrackers";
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
        end_date: dto.endDate ? new Date(dto.endDate) : null,
        price: dto.price,
        adults: dto.adults,
        children: dto.children,
        layovers: dto.layovers,
        currency: dto.currency,
        trip_type_id: dto.tripTypeId,
        ticket_class_code: dto.ticketClassCode,
    };
}

export function toFlightTrackerDTO(row: {
    id: string;
    user_id: string;
    fly_from: string;
    fly_to: string;
    start_date: Date;
    end_date: Date | null;
    price: number;
    currency: string;
    trip_type_id: number;
    layovers: number;
    company_id: number | null;
    adults: number;
    children: number;
    ticket_class_code: string;
    expired_at: Date | null;
    created_at: Date;
    updated_at: Date;
}): FlightTrackerDTO {
    return {
        id: row.id,
        userId: row.user_id,
        flyFrom: row.fly_from,
        flyTo: row.fly_to,
        startDate: row.start_date.toISOString(),
        endDate: row.end_date?.toISOString(),
        price: row.price,
        currency: row.currency,
        tripTypeId: row.trip_type_id,
        layovers: row.layovers,
        companyId: row.layovers,
        adults: row.adults,
        children: row.children,
        ticketClassCode: row.ticket_class_code,
        expiredAt: row.expired_at,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
    };
}
