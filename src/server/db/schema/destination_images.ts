// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import {integer, pgTable, serial, text, timestamp} from "drizzle-orm/pg-core";
import {municipalities} from "~/server/db/schema/municipalities";

export const destination_images = pgTable('destination_images', {
    id: serial("id")
        .primaryKey(),
    municipalityId: integer('municipality_id')
        .notNull()
        .references(() => municipalities.id, { onDelete: "cascade" }),
    url: text("url")
        .notNull(),
    createdAt: timestamp('created_at', { withTimezone:true })
        .defaultNow()
        .notNull(),
})