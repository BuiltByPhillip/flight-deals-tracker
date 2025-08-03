// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import { integer, uuid, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const ticket_classes = pgTable('ticket_classes', {
    id: integer('id').primaryKey(),
    code: text('code').notNull(),
    name: text('name').notNull(),
})