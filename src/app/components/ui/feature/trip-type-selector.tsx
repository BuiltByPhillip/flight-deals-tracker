"use client"

import type {TripTypeName} from "~/server/types/tripTypes";
import {cn} from "~/lib/utils";
import type {useSearchBarState} from "~/app/components/ui/feature/search-bar/state";

type TripTypeSelectorProps = {
    s: ReturnType<typeof useSearchBarState>
};


export function TripTypeSelector({s}: TripTypeSelectorProps) {

    return (
        <div className="grid grid-cols-2 bg-card rounded-full max-w-sm mx-33 mt-10 overflow-hidden">
            <div
                className={cn(
                    "text-center cursor-pointer px-4 py-2 rounded-full",
                    s.tripType === "one-way"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card")}
                onClick={() => {
                    s.setTripType("one-way")
                }}
            >
                One Way
            </div>
            <div
                className={cn(
                    "text-center cursor-pointer rounded-full px-4 py-2",
                    s.tripType === "return"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card")}
                onClick={(e) => {
                    s.setTripType("return")
                }}
            >
                Return
            </div>
        </div>
    );
}