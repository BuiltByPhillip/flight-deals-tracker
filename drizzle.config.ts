import { defineConfig } from "drizzle-kit";
import { env } from "~/env";

export default defineConfig({
	schema: "./src/server/db/schema",           // path to your schema files
	out: "./drizzle/migrations",            // where migrations go
	dialect: "postgresql",                  // ✅ required
	dbCredentials: {
		url: env.DATABASE_URL, // Neon or local connection string
	},
});
