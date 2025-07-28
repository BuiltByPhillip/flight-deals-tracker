import { Popover, PopoverTrigger, PopoverContent } from "../core/popover"
import {Button, buttonVariants} from "../core/button"
import { Label } from "../core/label"
import { cn } from "~/lib/utils";
import {DecrementButton, IncrementButton, SearchButton} from "~/app/components/ui/feature/action-button";
import React, {useState} from "react";
import {useCounter} from "~/app/hooks/useCounter";

interface passengerSelectionPopoverProps {
    isActive: boolean;
    onActivate: () => void;
    selectedAdults: number;
    setSelectedAdults: (num: number) => void;
    selectedTicketClass: string;
    setSelectedTicketClass: (ticketClass: string) => void;
    onOpenChange: (open: boolean) => void;
    isOpen: boolean;
    onSearchClick: () => void;
}

export function PassengerSelectionPopover ({isActive, onActivate, selectedAdults, setSelectedAdults, selectedTicketClass, setSelectedTicketClass, isOpen, onOpenChange, onSearchClick}: passengerSelectionPopoverProps) {
    // Adult Counter
    const { count, increment, decrement } = useCounter(
        1,
        1,
        selectedAdults,
        setSelectedAdults,
    );

    // Flight Class
    const flightClass = selectedTicketClass;
    const economy = () => setSelectedTicketClass("Economy");
    const business = () => setSelectedTicketClass("Business");
    const firstClass = () => setSelectedTicketClass("First Class");

    return (
        <div className={cn(
            "relative flex items-center h-full w-full",
        )}>
            <Popover
                open={isOpen}
                onOpenChange={onOpenChange}>
                <PopoverTrigger asChild>
                    <div
                        role="button"
                        tabIndex={0}
                        onClick={onActivate}
                        className={cn(
                            buttonVariants({ variant: "searchBar"}),
                            "cursor-pointer flex flex-col pl-6 h-full w-full bg-transparent items-start justify-start justify-center",
                            "rounded-full transition-colors",
                            isActive
                                ? "bg-primary shadow-md"
                                : "bg-transparent hover:bg-[var(--muted-searchbar)]"
                        )}
                    >
                        <span className="text-left">{count + " travelers, " + flightClass}</span>
                    </div>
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
                            <div className="w-full">
                                <Button
                                    variant={flightClass === "Economy" ? "default" : "outline"}
                                    onClick={economy}
                                    className="w-full"
                                >Economy</Button>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    variant={flightClass === "Business" ? "default" : "outline"}
                                    onClick={business}
                                >Business</Button>

                                <Button
                                    variant={flightClass === "First Class" ? "default" : "outline"}
                                    onClick={firstClass}
                                >First Class</Button>
                        </div>

                        </div>
                    </div>
                </PopoverContent>
            </Popover>
            <div className="absolute right-1 top-1/2 -translate-y-1/2 z-10">
                <SearchButton
                    className={cn(
                        "group h-12",
                        isOpen ? "w-24" : "w-12",
                        !isOpen && "hover:w-24"
                    )}
                    onClick={onSearchClick}
                    showLabel={isOpen}
                />
            </div>
        </div>

    )
}

















