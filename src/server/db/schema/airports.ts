// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import { integer, uuid, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const airports = pgTable('airports', {
    iata_code: text('iata_code')
        .primaryKey(),
    name: text('name')
        .notNull(),
    municipality: text('municipality')
        .notNull(),
    iso_country: text('iso_country')
        .notNull(),
})