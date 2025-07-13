import { Popover, PopoverTrigger, PopoverContent} from "../core/popover"
import { Button } from "../core/button"
import { Input } from "../core/input"
import { Label } from "../core/label"
import {cn} from "~/lib/utils";
import {Minus, Plus} from "lucide-react";
import {DecrementButton, IncrementButton} from "~/app/components/ui/feature/action-button";

interface passengerSelectionPopoverProps {
    heading: string;
    isActive: boolean;
    onActivate: () => void;
}


export function PassengerSelectionPopover ({heading, isActive, onActivate}: passengerSelectionPopoverProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    onClick={onActivate}
                    variant="searchBar"
                    className={cn(
                        "flex flex-col gap-0.3 pl-6 pr-6 h-full items-start w-auto justify-start justify-center",
                        'min-w-[${minButtonWidth}px] max-w-[${maxButtonWidth}px]',
                        isActive
                            ? "bg-primary shadow-md rounded-full"
                            : "bg-transparent hover:bg-[var(--muted-searchbar)]"
                    )}
                >
                    {heading}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="leading-none font-medium">Travelers</h4>
                    </div>
                    <div className="grid gap-2">
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="Luggage">Width</Label>
                            <DecrementButton/>

                            <IncrementButton/>
                        </div>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    )
}

















