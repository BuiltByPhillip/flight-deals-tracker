import { TRPCError } from "@trpc/server";
import { t } from "~/server/api/trpc/trpc"
import { users } from "~/server/db/schema/users"
import { clerkClient } from "@clerk/nextjs/server";
import type { User } from "@clerk/backend";
import { eq } from "drizzle-orm";

function getUserEmail(clerkUser: User): string {
    const email = clerkUser.emailAddresses[0]?.emailAddress

    if (!email) {
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Clerk user email not found" });
    }
    return email;
}

export const syncUserMiddleware = t.middleware(async ({ ctx, next}) => {
    const userId = ctx.session?.userId;
    const db = ctx.db // Passing the database from the context

    if (!userId) {
        throw new TRPCError({ code: "UNAUTHORIZED" });
    }
    const client = await clerkClient();
    const clerkUser = await client.users.getUser(userId)
    console.log("Retrieved the clerkUser: " + clerkUser)
    const userEmail = getUserEmail(clerkUser)

    // Check if user exists in Neon
    const dbUser = await db.query.users.findFirst({
        where: (u, {eq}) => eq(u.id, userId)
    })

    // If it does not exist, then we create the user inside our database
    if (!dbUser) {
        await db.insert(users).values({ id: userId, email: userEmail })
    }

    return next({
        ctx: {
            ...ctx,
            dbUser: dbUser ?? { id: userId, email: userEmail },
        }
    })
})