// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import { integer, uuid, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import {users} from "~/server/db/schema/users";
import {currencies} from "~/server/db/schema/currencies";
import {ticket_classes} from "~/server/db/schema/ticket_classes";
import {trip_types} from "~/server/db/schema/trip_types";
import {airports} from "~/server/db/schema/airports";

export const flight_trackers = pgTable('flight_trackers', {
    id: uuid('id')
        .primaryKey()
        .defaultRandom(), // Flight tracker ID (UUID)
    user_id: text('user_id')
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),
    fly_from: text('fly_from')
        .notNull()
        .references(() => airports.iataCode, { onDelete: "cascade" }),
    fly_to: text('fly_to')
        .notNull()
        .references(() => airports.iataCode, { onDelete: "cascade" }),
    start_date: timestamp('start_date', { withTimezone: true })
        .notNull(),
    end_date: timestamp('end_date', { withTimezone: true })
        .notNull(),
    price: integer('price')
        .notNull(),
    currency: text('currency')
        .notNull()
        .references(() => currencies.code, { onDelete: "cascade" }),
    trip_type_id: integer('trip_type_id')
        .notNull()
        .references(() => trip_types.id, { onDelete: "cascade" }),
    layovers: integer('layovers')
        .notNull(),
    company_id: integer('company_id'), // Should at some point reference a company table
    adults: integer('adults')
        .notNull(),
    children: integer('children')
        .notNull(),
    ticket_class_code: text('ticket_class_code')
        .notNull()
        .references(() => ticket_classes.code, { onDelete: "cascade" }),
    deleted_at: timestamp('deleted_at', { withTimezone:true }),
    expired_at: timestamp('expired_at', { withTimezone:true }),
    created_at: timestamp('created_at', { withTimezone:true })
        .defaultNow()
        .notNull(),
    updated_at: timestamp('updated_at', { withTimezone:true })
        .defaultNow()
        .notNull(),
})




















