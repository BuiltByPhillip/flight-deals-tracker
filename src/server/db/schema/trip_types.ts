// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import { integer, uuid, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const trip_types = pgTable('trip_types', {
    id: integer('id').primaryKey(),
    name: text('name').notNull(),
})