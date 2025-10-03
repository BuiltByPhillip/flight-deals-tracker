// npx tsx scripts/seed-local.ts

import "dotenv/config";
import { db } from "~/server/db"; // Use main database setup (auto-detects local vs Neon)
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
    { code: "M", name: "Economy" },
    { code: "C", name: "Business" },
    { code: "F", name: "First Class" },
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
).onConflictDoNothing();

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

// Insert destination images only for municipalities that exist in filtered airports
const destinationImageData = [
    { municipalityName: "New York", isoCountry: "US", url: "https://images.unsplash.com/photo-1516893842880-5d8aada7ac05?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    { municipalityName: "Tokyo", isoCountry: "JP", url: "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    { municipalityName: "Paris", isoCountry: "FR", url: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    { municipalityName: "Rome", isoCountry: "IT", url: "https://plus.unsplash.com/premium_photo-1675975706513-9daba0ec12a8?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    { municipalityName: "London", isoCountry: "GB", url: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?q=80&w=1365&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    { municipalityName: "Copenhagen", isoCountry: "DK", url: "https://images.unsplash.com/photo-1561560392-39ff98f2d54c?q=80&w=989&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    { municipalityName: "Berlin", isoCountry: "DE", url: "https://images.unsplash.com/photo-1526571921637-50f912df64d5?q=80&w=1336&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
];

// Filter destination images to only include municipalities that exist in our filtered airports
const validDestinationImages = destinationImageData.filter(img =>
    filtered.some(airport =>
        airport.municipality === img.municipalityName &&
        airport.iso_country === img.isoCountry
    )
);

await db.insert(destination_images).values(validDestinationImages).onConflictDoNothing();

console.log("✅ Seeded airports successfully");