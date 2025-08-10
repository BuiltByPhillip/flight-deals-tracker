// npx tsx scripts/seed.ts

import "dotenv/config";
import { db } from "~/server/db"; // or wherever your drizzle db instance is
import { trip_types } from "~/server/db/schema/trip_types";
import { ticket_classes } from "~/server/db/schema/ticket_classes";
import { currencies } from "~/server/db/schema/currencies";
import { airports } from "~/server/db/schema/airports";
import {filterAirports} from "~/server/api/airports";
import {memberships} from "~/server/db/schema/memberships";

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

await db.insert(airports).values(
    filtered.map((a) => ({
        iata_code: a.iata_code,
        name: a.name,
        municipality: a.municipality,
        iso_country: a.iso_country,
    }))
).onConflictDoNothing();

await db.insert(memberships).values([
    { id: 0, membership: "admin" },
    { id: 1, membership: "free" },
    { id: 2, membership: "premium" },
    { id: 3, membership: "vip" },
]).onConflictDoNothing();

console.log("✅ Seeded airports successfully");
