"use client";

import { useState } from "react";
import {Button} from "~/app/components/ui/core/button";
import {ExpandableCard} from "~/app/components/ui/feature/expandable-card";
import {useUser} from "@clerk/nextjs";
import {useFlightTrackerCards} from "~/app/hooks/useFlightTrackerCards";


export function FlightTrackerSection() {
    const { isSignedIn } = useUser();
    const { cards, isLoading } = useFlightTrackerCards();
    const [showAll, setShowAll] = useState(false);

    const INITIAL_CARD_COUNT = 3;
    const hasMoreCards = cards && cards.length > INITIAL_CARD_COUNT;

    return (
        <div className="w-full h-full">
            <div className="flex justify-between">
                <h2 className="text-background md:text-xl lg:text-2xl xl:text-3xl font-semibold">
                    Your Flight Trackers
                </h2>
                {isSignedIn && hasMoreCards && !isLoading && (
                    <Button
                        variant="outline"
                        className="!border-1 !border-background text-background hover:text-foreground"
                        onClick={() => setShowAll(!showAll)}
                    >
                        {showAll ? "Show Less" : "See All"}
                    </Button>
                )}
            </div>
            <div className="py-8">
                <ExpandableCard showAll={showAll} setShowAll={setShowAll} />
            </div>
        </div>


    );
}