// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import {integer, pgTable, text, timestamp} from "drizzle-orm/pg-core";
import {memberships} from "~/server/db/schema/memberships";

export const users = pgTable('users', {
    id: text('id')
        .primaryKey(),  // Clerk user ID (UUID)
    firstName: text('first_name'),
    lastName: text('last_name'),
    email: text('email')
        .notNull(),
    emailVerified: timestamp('email_verified', { withTimezone: true }),
    countryCode: text('country_code'),
    phoneNumber: text('phone_number'),
    phoneVerified: timestamp('phone_verified', { withTimezone: true }),
    membershipId: integer('membership_id')
        .notNull()
        .references(() => memberships.id)
        .default(1),
    bannedAt: timestamp('banned_at', { withTimezone: true }),
    lastLoginAt: timestamp('last_login_at', { withTimezone: true })
        .defaultNow(),
    createdAt: timestamp('created_at', { withTimezone: true })
        .defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
        .defaultNow(),
});