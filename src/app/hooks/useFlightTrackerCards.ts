import { api } from "~/trpc/react";
import { dtoToCard } from "~/lib/mappers/flightTrackers";

export function useFlightTrackerCards() {
    const { data, isLoading, error } = api.flightTrackers.getAll.useQuery();
    return {
        cards: data?.map(dtoToCard) ?? [],
        isLoading,
        error,
    };
}