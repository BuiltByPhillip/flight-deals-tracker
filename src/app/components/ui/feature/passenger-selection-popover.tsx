import { Popover, PopoverTrigger, PopoverContent } from "../core/popover"
import { Button } from "../core/button"
import { Label } from "../core/label"
import { cn } from "~/lib/utils";
import { DecrementButton, IncrementButton } from "~/app/components/ui/feature/action-button";
import {useState} from "react";
import {useCounter} from "~/app/hooks/useCounter";

interface passengerSelectionPopoverProps {
    heading: string;
    isActive: boolean;
    onActivate: () => void;
}

export function PassengerSelectionPopover ({heading, isActive, onActivate}: passengerSelectionPopoverProps) {
    // Adult Counter
    const { count, increment, decrement } = useCounter(1, 1)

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
                        <div className="grid grid-cols-2 items-center gap-4">
                            <Label htmlFor="Adults">Adults</Label>
                            <div className="grid grid-cols-3 gap-2 items-center">
                                <DecrementButton onClick={decrement}/>
                                <span className="text-center">{count}</span>
                                <IncrementButton onClick={increment}/>
                            </div>


                        </div>
                    </div>
                    <div className="space-y-2">
                        <h4 className="leading-none font-medium">Ticket Class</h4>
                    </div>
                    <div className="grid gap-2">
                        <Button variant="outline">Economy</Button>
                        <Button variant="outline">Business</Button>
                        <Button variant="outline">First Class</Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    )
}

















