import { drizzle } from 'drizzle-orm/neon-http'
import {users} from "~/server/db/schema/users";

const sql = drizzle(process.env.DATABASE_URL);
export const db = drizzle(sql, { schema: { users } })