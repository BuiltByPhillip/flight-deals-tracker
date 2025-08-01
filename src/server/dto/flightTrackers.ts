import { z } from "zod";
import type {flight_trackers} from "~/server/db/schema/flight_trackers";

export const createFlightTrackerSchema = z.object({
    flyFrom: z.string().min(3), // IATA code
    flyTo: z.string().min(3),
    startDate: z.string().datetime(),
    endDate: z.string().datetime(),
    price: z.number().int(),
    adults: z.number().int().min(1),
    children: z.number().int().min(0),
    layover: z.number().int().min(0),
    currency: z.string().length(3), // e.g. DKK
    tripTypeId: z.number().int(),
    ticketClassId: z.number().int(),
});

export const flightTrackerDto = createFlightTrackerSchema.extend({
    id: z.string(),
})

export type CreateFlightTrackerDto = z.infer<typeof createFlightTrackerSchema>;
export type FlightTrackerDto = z.infer<typeof flightTrackerDto>
