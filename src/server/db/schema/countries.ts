// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import {pgTable, text} from "drizzle-orm/pg-core";
import {municipalities} from "~/server/db/schema/municipalities";


export const countries = pgTable('countries', {
    isoCode: text('iso_code')
        .primaryKey(),
    name: text('name')
        .notNull(),
});