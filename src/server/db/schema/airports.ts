// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import {integer, pgTable, text} from "drizzle-orm/pg-core";
import {municipalities} from "~/server/db/schema/municipalities";

export const airports = pgTable('airports', {
    iataCode: text('iata_code')
        .primaryKey(),
    name: text('name')
        .notNull(),
    municipalityId: integer('municipality_id')
        .notNull()
        .references(() => municipalities.id, { onDelete: "cascade" }),
});