import { useEffect, useState, useRef } from "react";
import { useUser } from "@clerk/nextjs";
import { api } from "~/trpc/react";

export function useFlightTrackerCards() {
    const { isSignedIn } = useUser();

    const { data, isLoading, error } = api.flightTrackers.getCards.useQuery(undefined, {
        staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
        gcTime: 30 * 60 * 1000, // Keep in cache for 30 minutes
        refetchOnWindowFocus: false, // Don't refetch when window regains focus
        refetchOnMount: false, // Don't refetch on component mount if data exists
        enabled: !!isSignedIn, // Only fetch when user is signed in
    });
    const [newlyAddedCards, setNewlyAddedCards] = useState<Set<string>>(new Set());
    const previousCardIdsRef = useRef<Set<string>>(new Set());

    const cards = data ?? [];

    useEffect(() => {
        if (cards.length > 0) {
            const currentCardIds = new Set(cards.map(card => card.id));
            const newCards = new Set<string>();

            // Find cards that are in current but not in previous
            for (const cardId of currentCardIds) {
                if (!previousCardIdsRef.current.has(cardId)) {
                    newCards.add(cardId);
                }
            }

            if (newCards.size > 0) {
                setNewlyAddedCards(newCards);
                // Clear newly added cards after animation time
                setTimeout(() => {
                    setNewlyAddedCards(new Set());
                }, 1000);
            }

            // Update ref without causing re-render
            previousCardIdsRef.current = currentCardIds;
        }
    }, [cards.length]); // Only depend on cards.length, not the cards array itself

    return {
        cards,
        isLoading,
        error,
        newlyAddedCards,
    };
}