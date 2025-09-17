"use client";

import {Button} from "~/app/components/ui/core/button";
import {ExpandableCard} from "~/app/components/ui/feature/expandable-card";
import {useUser} from "@clerk/nextjs";


export function FlightTrackerSection() {
    const { isSignedIn } = useUser();

    return (
        <div className="w-full h-full">
            <div className="flex justify-between">
                <h2 className="text-background md:text-xl lg:text-2xl xl:text-3xl font-semibold">
                    Your Flight Trackers
                </h2>
                {isSignedIn && (
                    <Button variant="outline" className="!border-1 !border-background text-background hover:text-foreground">
                        See All
                    </Button>
                )}
            </div>
            <div className="py-8">
                <ExpandableCard/>
            </div>
        </div>


    );
}