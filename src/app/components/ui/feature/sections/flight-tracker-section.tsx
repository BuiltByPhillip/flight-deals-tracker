import {Button} from "~/app/components/ui/core/button";
import {ExpandableCardDemo} from "~/app/components/ui/feature/expandable-card";


export function FlightTrackerSection() {
    return (
        <div className="px-64 py-8">
            <div className="flex justify-between">
                <h2 className="text-background xl:text-4xl font-semibold">
                    Your Flight Trackers
                </h2>
                <Button variant="outline" className="outline text-background outline-background">
                    See All
                </Button>
            </div>
            <div>
                <ExpandableCardDemo/>
            </div>
        </div>


    );
}