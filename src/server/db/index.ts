import { drizzle } from 'drizzle-orm/neon-http'
import { users } from "~/server/db/schema/users";

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in environment variables.");
}

export const db = drizzle(process.env.DATABASE_URL, { schema: { users } })