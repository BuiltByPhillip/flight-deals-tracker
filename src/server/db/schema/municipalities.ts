// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import {pgTable, serial, text, unique} from "drizzle-orm/pg-core";
import {countries} from "~/server/db/schema/countries";


export const municipalities = pgTable("municipalities", {
    id: serial("id")
        .primaryKey(),
    name: text("name")
        .notNull(),
    isoCountry: text("iso_country")
        .notNull()
        .references(() => countries.isoCode, { onDelete: "cascade" }),
});
