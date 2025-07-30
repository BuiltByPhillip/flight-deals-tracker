import type {InferInsertModel, InferSelectModel} from "drizzle-orm";
import { flight_trackers } from "~/server/db/schema/flight_trackers";

export type NewFlightTracker = InferInsertModel<typeof flight_trackers>;
export type FlightTracker = InferSelectModel<typeof flight_trackers>;