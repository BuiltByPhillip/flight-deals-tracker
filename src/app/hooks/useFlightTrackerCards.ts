import { api } from "~/trpc/react";

export function useFlightTrackerCards() {
    const { data, isLoading, error } = api.flightTrackers.getCards.useQuery();
    return {
        cards: data ?? [],
        isLoading,
        error,
    };
}