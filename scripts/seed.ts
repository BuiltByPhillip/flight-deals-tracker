// npx tsx scripts/seed.ts

import "dotenv/config";
import { db } from "~/server/db"; // or wherever your drizzle db instance is
import { trip_types } from "~/server/db/schema/trip_types";
import { ticket_classes } from "~/server/db/schema/ticket_classes";
import { currencies } from "~/server/db/schema/currencies";
import { airports } from "~/server/db/schema/airports";
import {filterAirports} from "~/server/api/airports";
import {memberships} from "~/server/db/schema/memberships";
import {destination_images} from "~/server/db/schema/destination_images";
import {loadCountries} from "~/server/api/countries";
import {countries} from "~/server/db/schema/countries";
import {municipalities} from "~/server/db/schema/municipalities";

const countryData = loadCountries();
const filtered = filterAirports();

await db.insert(trip_types).values([
    { id: 1, name: "One-way" },
    { id: 2, name: "Return trip" },
]).onConflictDoNothing();

await db.insert(ticket_classes).values([
    { id: 1, code: "M", name: "Economy" },
    { id: 2, code: "C",name: "Business" },
    { id: 3, code: "F",name: "First Class" },
]).onConflictDoNothing();

await db.insert(currencies).values([
    { code: "DKK", name: "Danish krone" },
    { code: "USD", name: "American dollar" },
    { code: "EUR", name: "Euro"},
]).onConflictDoNothing();

await db.insert(countries).values(
    countryData.map((c) => ({
        isoCode: c.Code,
        name: c.Name,
    }))
).onConflictDoNothing();

await db.insert(municipalities).values(
    filtered.map((a) => ({
        name: a.municipality,
        isoCountry: a.iso_country,
    }))
);

await db.insert(airports).values(
    filtered.map((a) => ({
        iataCode: a.iata_code,
        name: a.name,
        municipalityName: a.municipality,
        isoCountry: a.iso_country,
    }))
).onConflictDoNothing();

await db.insert(memberships).values([
    { id: 0, membership: "admin" },
    { id: 1, membership: "free" },
    { id: 2, membership: "premium" },
    { id: 3, membership: "vip" },
]).onConflictDoNothing();

await db.insert(destination_images).values(
    { municipalityName: "New York", isoCountry: "US", url: "https://images.unsplash.com/photo-1516893842880-5d8aada7ac05?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
).onConflictDoNothing();

console.log("✅ Seeded airports successfully");
