import { z } from "zod";
import type {flight_trackers} from "~/server/db/schema/flight_trackers";

export const createFlightTrackerSchema = z.object({
    flyFrom: z.string().min(3), // IATA code
    flyTo: z.string().min(3),
    startDate: z.string().datetime(),
    endDate: z.string().datetime(),
    price: z.number().int(),
    currency: z.string().length(3), // e.g. DKK
    tripTypeId: z.number().int(),
    layovers: z.number().int().min(0),
    adults: z.number().int().min(1),
    children: z.number().int().min(0),
    ticketClassId: z.number().int(),
});

export const FlightTrackerDTO = createFlightTrackerSchema.extend({
    id: z.string(),
    userId: z.string(),
    companyId: z.number().int(),
    expiredAt: z.date().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
})

export type CreateFlightTrackerDto = z.infer<typeof createFlightTrackerSchema>;
export type FlightTrackerDTO = z.infer<typeof FlightTrackerDTO>
