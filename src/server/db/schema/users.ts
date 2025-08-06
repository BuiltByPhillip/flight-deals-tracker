// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import {memberships} from "~/server/db/schema/memberships";

export const users = pgTable('users', {
    id: text('id')
        .primaryKey(),  // Clerk user ID (UUID)
    email: text('email')
        .notNull(),
    membership: text('membership')
        .notNull()
        .references(() => memberships.membership)
        .default('free'),
    createdAt: timestamp('created_at', { withTimezone: true })
        .defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
        .defaultNow(),
});