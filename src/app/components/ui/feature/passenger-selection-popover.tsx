import { Popover, PopoverTrigger, PopoverContent } from "../core/popover"
import { Button } from "../core/button"
import { Label } from "../core/label"
import { cn } from "~/lib/utils";
import {DecrementButton, IncrementButton, SearchButton} from "~/app/components/ui/feature/action-button";
import React, {useState} from "react";
import {useCounter} from "~/app/hooks/useCounter";
import {useRegisterClass} from "~/app/hooks/useRegisterClass";

interface passengerSelectionPopoverProps {
    isActive: boolean;
    onActivate: () => void;
}

export function PassengerSelectionPopover ({isActive, onActivate}: passengerSelectionPopoverProps) {
    // Adult Counter
    const { count, increment, decrement } = useCounter(1, 1);

    // Flight Class
    const { flightClass, economy, business, firstClass} = useRegisterClass()

    return (
        <div className={cn(
            "relative flex items-center pr-19 h-full rounded-full transition-colors",
            isActive
                ? "bg-primary shadow-md"
                : "bg-transparent hover:bg-[var(--muted-searchbar)]"
        )}>
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        onClick={onActivate}
                        variant="searchBar"
                        className={cn(
                            "flex flex-col gap-0.3 pl-6 pr-6 h-full bg-transparent items-start w-auto justify-start justify-center",
                        )}
                    >
                        {count + " travelers, " + flightClass}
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
                        <hr/>
                        <div className="space-y-2">
                            <h4 className="leading-none font-medium">Ticket Class</h4>
                        </div>
                        <div className="grid gap-2">
                            <Button variant="default" onClick={economy}>Economy</Button>
                            <Button variant="default" onClick={business}>Business</Button>
                            <Button variant="default" onClick={firstClass}>First Class</Button>
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
            <div className="absolute right-1 top-1/2 -translate-y-1/2">
                <SearchButton className="group h-12 w-12 hover:w-24"/>
            </div>
        </div>

    )
}

















