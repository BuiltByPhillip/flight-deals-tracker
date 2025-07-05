import { protectedProcedure, createTRPCRouter } from "~/server/api/trpc/trpc";
import { syncUserMiddleware } from "~/server/api/trpc/syncUserMiddleware"; // ← import it

export const userRouter = createTRPCRouter({
    getMe: protectedProcedure
        .use(syncUserMiddleware) // ← now ctx.dbUser is available
        .query(({ ctx }) => {
            return ctx.dbUser; // ← works because of the middleware
        }),
});
