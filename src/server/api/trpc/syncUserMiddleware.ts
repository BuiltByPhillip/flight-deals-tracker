import { TRPCError } from "@trpc/server";
import { t } from "~/server/api/trpc/trpc"
import { users } from "~/server/db/schema/users"

export const syncUserMiddleware = t.middleware(async ({ ctx, next}) => {
    const sessionUser = ctx.session?.user;
    const db = ctx.db // Passing the database from the context

    if (!sessionUser || !sessionUser.id || !sessionUser.email) {
        throw new TRPCError({ code: "UNAUTHORIZED" });
    }

    const userId = sessionUser.id
    const email = sessionUser.email

    // Check if user exists in Neon
    const dbUser = await db.query.users.findFirst({
        where: (u, {eq}) => eq(u.id, userId)
    })

    if (!dbUser) {
        await db.insert(users).values({ id: userId, email: email })
    }

    return next({
        ctx: {
            ...ctx,
            dbUser: dbUser ?? { id: userId, email },
        }
    })
})