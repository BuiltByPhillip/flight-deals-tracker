import { db } from "~/server/db";
import { flight_trackers } from "~/server/db/schema/flight_trackers";
import { and, eq, isNull } from "drizzle-orm";
import { TRPCError } from "@trpc/server";

export async function deleteFlightTracker(flightTrackerId: string, userID: string): Promise<void> {
    // First verify the flight tracker exists and belongs to the user
    const existingTracker = await db
        .select()
        .from(flight_trackers)
        .where(
            and(
                eq(flight_trackers.id, flightTrackerId),
                eq(flight_trackers.user_id, userID),
                isNull(flight_trackers.deleted_at) // Only select non-deleted trackers
            )
        )
        .limit(1);

    if (existingTracker.length === 0) {
        throw new TRPCError({
            code: "NOT_FOUND",
            message: "Flight tracker not found or already deleted"
        });
    }

    // Soft delete by setting deleted_at timestamp
    await db
        .update(flight_trackers)
        .set({
            deleted_at: new Date(),
            updated_at: new Date()
        })
        .where(
            and(
                eq(flight_trackers.id, flightTrackerId),
                eq(flight_trackers.user_id, userID)
            )
        );
}