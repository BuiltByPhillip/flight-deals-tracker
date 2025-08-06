// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import { pgTable, text, timestamp, integer } from "drizzle-orm/pg-core";

export const memberships = pgTable('memberships', {
    id: integer('id')
        .primaryKey(),
    membership: text('membership')
        .notNull(),
    created_at: timestamp('created_at', { withTimezone: true })
        .defaultNow(),
});