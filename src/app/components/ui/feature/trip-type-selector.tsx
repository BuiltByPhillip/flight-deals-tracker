"use client"

import type {TripTypeName} from "~/server/types/tripTypes";
import {cn} from "~/lib/utils";

type TripTypeSelectorProps = {
    tripType: TripTypeName;
    setTripType: (value: TripTypeName) => void;
};


export function TripTypeSelector({tripType, setTripType}: TripTypeSelectorProps) {

    return (
        <div className="grid grid-cols-2 bg-card rounded-full max-w-sm mx-33 mt-10 overflow-hidden">
            <div
                className={cn(
                    "text-center cursor-pointer px-4 py-2 rounded-full",
                    tripType === "one-way"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card")}
                onClick={() => {
                    setTripType("one-way")
                }}
            >
                One Way
            </div>
            <div
                className="text-center cursor-pointer rounded-full hover:bg-primary hover:text-primary-foreground px-4 py-2"
                onClick={(e) => {
                    setTripType("return")
                }}
            >
                Return
            </div>
        </div>
    );
}