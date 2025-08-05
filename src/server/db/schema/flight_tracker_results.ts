// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import {integer, uuid, pgTable, text, timestamp, uniqueIndex} from "drizzle-orm/pg-core";
import {users} from "~/server/db/schema/users";
import {flight_trackers} from "~/server/db/schema/flight_trackers";
import {airports} from "~/server/db/schema/airports";
import {currencies} from "~/server/db/schema/currencies";

export const flight_tracker_results = pgTable('flight_tracker_results', {
    id: uuid('id')
        .primaryKey()
        .defaultRandom(),
    tracker_id: uuid('tracker_id')
        .notNull()
        .references(() => flight_trackers.id, { onDelete: "cascade" }),
    kiwi_id: text('kiwi_id')
        .notNull(),
    fly_from: text('fly_from')
        .notNull()
        .references(() => airports.iata_code, { onDelete: "cascade" }),
    fly_to: text('fly_to')
        .notNull()
        .references(() => airports.iata_code, { onDelete: "cascade" }),
    local_outbound_start_date: timestamp('local_outbound_start_date', { withTimezone: true })
        .notNull(),
    local_outbound_end_date: timestamp('local_outbound_end_date', { withTimezone: true })
        .notNull(),
    local_return_start_date: timestamp('local_return_start_date', { withTimezone: true })
        .notNull(),
    local_return_end_date: timestamp('local_return_end_date', { withTimezone: true })
        .notNull(),
    price: integer('price')
        .notNull(),
    currency: text('currency')
        .notNull()
        .references(() => currencies.code, { onDelete: "cascade" }),
    layovers: integer('layovers')
        .notNull(),
    company_id: text('company'),
    created_at: timestamp('created_at', { withTimezone:true })
        .defaultNow()
        .notNull(),
    sent_alert_at: timestamp('sent_alert_at', { withTimezone:true }),
    }, (table) => ({
        trackerKiwiUnique: uniqueIndex(
            "flight_tracker_results_tracker_kiwi_uniq"
        ).on(table.tracker_id, table.kiwi_id),
    })
);