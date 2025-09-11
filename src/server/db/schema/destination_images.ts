// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import {pgTable, serial, text, timestamp} from "drizzle-orm/pg-core";
import {airports} from "~/server/db/schema/airports";

export const destination_images = pgTable('destination_images', {
    id: serial("id").primaryKey(),
    municipality: text('municipality')
        .notNull()
        .references(() => airports.municipality, { onDelete: "cascade" }),
    url: text("url")
        .notNull(),
    created_at: timestamp('created_at', { withTimezone:true })
        .defaultNow()
        .notNull(),
})