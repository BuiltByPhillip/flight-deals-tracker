// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import { pgTable, text, timestamp, uuid, serial } from "drizzle-orm/pg-core";
import { flight_tracker_results } from "~/server/db/schema/flight_tracker_results";

export const short_links = pgTable('short_links', {
    id: serial('id')
        .primaryKey(),
    slug: text('slug')
        .notNull()
        .unique(),
    original_url: text('original_url').
        notNull(),
    flight_tracker_results_id: uuid('flight_tracker_results_id')
        .notNull()
        .references(() => flight_tracker_results.id, { onDelete: "cascade" }),
    clicked_at: timestamp('clicked_at', { withTimezone: true }),
    created_at: timestamp('created_at', { withTimezone: true })
        .defaultNow(),
});