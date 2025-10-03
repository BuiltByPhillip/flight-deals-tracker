import "dotenv/config";
import { env } from "~/env";
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';
import { drizzle as drizzlePostgres } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { users } from "~/server/db/schema/users";
import { airports } from "~/server/db/schema/airports";
import { currencies } from "~/server/db/schema/currencies";
import { flight_trackers } from "~/server/db/schema/flight_trackers";
import { ticket_classes } from "~/server/db/schema/ticket_classes";
import { trip_types } from "~/server/db/schema/trip_types";

if (!env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in environment variables.");
}

const schema = {
    airports,
    currencies,
    flight_trackers,
    ticket_classes,
    trip_types,
    users
};

// Check if we're using local PostgreSQL or Neon
const isLocalDatabase = env.DATABASE_URL.includes('localhost') || env.DATABASE_URL.includes('127.0.0.1');

export const db = isLocalDatabase
    ? drizzlePostgres(postgres(env.DATABASE_URL), { schema })
    : drizzleNeon(env.DATABASE_URL, { schema });