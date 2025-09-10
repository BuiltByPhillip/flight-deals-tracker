import {Button} from "~/app/components/ui/core/button";
import {ExpandableCard} from "~/app/components/ui/feature/expandable-card";


export function FlightTrackerSection() {
    return (
        <div className="px-8 py-8 md:px-16 md:py-16 lg:px-32 lg:py-32 xl:px-64 xl:py-8">
            <div className="flex justify-between">
                <h2 className="text-background md:text-xl lg:text-2xl xl:text-3xl font-semibold">
                    Your Flight Trackers
                </h2>
                <Button variant="outline" className="outline text-background outline-background">
                    See All
                </Button>
            </div>
            <div className="pt-4 px-4">
                <ExpandableCard/>
            </div>
        </div>


    );
}