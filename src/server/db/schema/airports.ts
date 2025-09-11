// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import {foreignKey, integer, pgTable, text} from "drizzle-orm/pg-core";
import {municipalities} from "~/server/db/schema/municipalities";
import {countries} from "~/server/db/schema/countries";

export const airports = pgTable('airports', {
    iataCode: text('iata_code')
        .primaryKey(),
    name: text('name')
        .notNull(),
    municipalityName: text("municipality_name")
        .notNull(),
    isoCountry: text("iso_country")
        .notNull()
}, (table) => [
    foreignKey({
        columns: [table.municipalityName, table.isoCountry],
        foreignColumns: [municipalities.name, municipalities.isoCountry],
        name: "custom_fk"
    })
]);