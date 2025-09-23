import { userRouter } from "~/server/api/routers/user";
import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc/trpc";
import { airportRouter } from "~/server/api/routers/airports";
import { flightTrackersRouter } from "~/server/api/routers/flightTrackers";
import { imageRouter } from "~/server/api/routers/images";
import { kiwiRouter } from "~/server/api/routers/kiwi";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
	user: userRouter,
	airports: airportRouter,
	flightTrackers: flightTrackersRouter,
	images: imageRouter,
	kiwi: kiwiRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);
