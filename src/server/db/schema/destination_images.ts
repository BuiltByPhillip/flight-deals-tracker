// To update the database schema, run the following commands.
//  1. This will generate the migration: npx drizzle-kit generate
//  2. This will push the migration to neon: npx drizzle-kit push

import {foreignKey, integer, pgTable, serial, text, timestamp} from "drizzle-orm/pg-core";
import {municipalities} from "~/server/db/schema/municipalities";

export const destination_images = pgTable('destination_images', {
    id: serial("id")
        .primaryKey(),
    municipalityName: text('municipality_name')
        .notNull(),
    isoCountry: text("iso_country")
        .notNull(),
    url: text("url")
        .notNull(),
    unsplashId: text("unsplash_id"),
    photographer: text("photographer"),
    photographerUrl: text("photographer_url"),
    createdAt: timestamp('created_at', { withTimezone:true })
        .defaultNow()
        .notNull(),
}, (table) => [
    foreignKey({
        columns: [table.municipalityName, table.isoCountry],
        foreignColumns: [municipalities.name, municipalities.isoCountry],
        name: "custom_fk"
    })
]);