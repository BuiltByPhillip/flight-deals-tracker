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
        return next({ ctx: { ...ctx, dbUser: null } });
    }

    const client = await clerkClient();

    const clerkUser = await client.users.getUser(userId)
    const userEmail = getUserEmail(clerkUser)

    const userFirstName = clerkUser?.firstName
    const userLastname = clerkUser?.lastName

    // Check if user exists in Neon
    let dbUser = await db.query.users.findFirst({
        where: (u, {eq}) => eq(u.id, userId)
    })

    // If it does not exist, then we create the user inside our database
    if (!dbUser) {
        const [newUser] = await db.insert(users).values({ id: userId, email: userEmail, firstName: userFirstName, lastName: userLastname }).returning()
        dbUser = newUser;
    }


    return next({
        ctx: {
            ...ctx,
            dbUser,
        }
    })
})