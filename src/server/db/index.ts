import "dotenv/config";
import { env } from "~/env";
import { drizzle } from 'drizzle-orm/neon-http'
import { users } from "~/server/db/schema/users";
import { airports } from "~/server/db/schema/airports";
import { currencies } from "~/server/db/schema/currencies";
import { flight_trackers } from "~/server/db/schema/flight_trackers";
import { ticket_classes } from "~/server/db/schema/ticket_classes";
import { trip_types } from "~/server/db/schema/trip_types";

if (!env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in environment variables.");
}

export const db = drizzle(env.DATABASE_URL, { schema: {
        airports,
        currencies,
        flight_trackers,
        ticket_classes,
        trip_types,
        users } })