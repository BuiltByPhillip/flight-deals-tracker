import { Popover, PopoverTrigger, PopoverContent } from "../core/popover"
import {Button, buttonVariants} from "../core/button"
import { Label } from "../core/label"
import { cn } from "~/lib/utils";
import {DecrementButton, IncrementButton, SearchButton} from "~/app/components/ui/feature/action-button";
import React, {useState} from "react";
import {useCounter} from "~/app/hooks/useCounter";

interface passengerSelectionPopoverProps {
    isActive?: boolean;
    onActivate?: () => void;
    selectedAdults: number;
    setSelectedAdults: (num: number) => void;
    selectedChildren: number;
    setSelectedChildren: (num: number) => void;
    selectedLayovers: number;
    setSelectedLayovers: (num: number) => void;
    selectedTicketClass: string;
    setSelectedTicketClass: (ticketClassCode: string) => void;
    onOpenChange?: (open: boolean) => void;
    isOpen?: boolean;
    onSearchClick?: () => void;
}

export function AdditionsSelectionPopover ({isActive, onActivate, selectedAdults, setSelectedAdults, selectedChildren, setSelectedChildren, selectedLayovers, setSelectedLayovers, selectedTicketClass, setSelectedTicketClass, isOpen, onOpenChange, onSearchClick}: passengerSelectionPopoverProps) {
    // Adults counter
    const {
        count: adultCount,
        increment: adultIncrement,
        decrement: adultDecrement,
    } = useCounter(
        1,
        1,
        selectedAdults,
        setSelectedAdults,
    );
    // Children counter
    const {
        count: childrenCount,
        increment: childrenIncrement,
        decrement: childrenDecrement,
    } = useCounter(
        0,
        0,
        selectedChildren,
        setSelectedChildren,
    );
    // Layover counter
    const {
        count: layoverCount,
        increment: layoverIncrement,
        decrement: layoverDecrement,
    } = useCounter(
        0,
        0,
        selectedLayovers,
        setSelectedLayovers,
        5 // Maximum 5 layovers
    );


    // Flight Class
    const ticketClassOptions = [
        { code: "M", name: "Economy" },
        { code: "C", name: "Business" },
        { code: "F", name: "First Class" },
    ];
    const flightClassCode = selectedTicketClass;
    const economy = () => setSelectedTicketClass("M");
    const business = () => setSelectedTicketClass("C");
    const firstClass = () => setSelectedTicketClass("F");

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
                            "cursor-pointer flex flex-col h-full w-full bg-transparent items-start justify-start justify-center rounded-2xl",
                            "transition-colors",
                            isActive
                                ? "bg-primary shadow-md rounded-full"
                                : "bg-transparent hover:bg-[var(--muted-searchbar)]"
                        )}
                    >
                        <span className="text-left text-primary">{(adultCount + childrenCount) + " travelers, " + ticketClassOptions.find(t => t.code === flightClassCode)?.name}</span>
                    </div>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                    <div className="grid gap-4">
                        <div className="space-y-2">
                            <h4 className="leading-none font-medium">Travelers</h4>
                        </div>
                        <div className="grid gap-2">
                            <div className="grid grid-cols-2 items-center gap-4">
                                <Label htmlFor="adultCount" className="text-sm font-medium">
                                    Adults{" "}
                                    <span className="text-muted-foreground text-xs font-normal">(12 and above)</span>
                                </Label>
                                <div className="grid grid-cols-3 gap-2 items-center">
                                    <DecrementButton onClick={adultDecrement}/>
                                    <span className="text-center">{adultCount}</span>
                                    <IncrementButton onClick={adultIncrement}/>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 items-center gap-4">
                                <Label htmlFor="childrenCount" className="text-sm font-medium">
                                    Children{" "}
                                    <span className="text-muted-foreground text-xs font-normal">(less than 12)</span>
                                </Label>
                                <div className="grid grid-cols-3 gap-2 items-center">
                                    <DecrementButton onClick={childrenDecrement}/>
                                    <span className="text-center">{childrenCount}</span>
                                    <IncrementButton onClick={childrenIncrement}/>
                                </div>
                            </div>
                        </div>
                        <hr/>
                        <div className="grid grid-cols-2 items-center gap-4">
                            <Label htmlFor="layoverCount" className="text-sm font-medium">
                                Layovers{" "}
                                <span className="text-muted-foreground text-xs font-normal">(max)</span>
                            </Label>
                            <div className="grid grid-cols-3 gap-2 items-center">
                                <DecrementButton onClick={layoverDecrement}/>
                                <span className="text-center">{layoverCount === 0 ? "Direct" : layoverCount}</span>
                                <IncrementButton onClick={layoverIncrement}/>
                            </div>
                        </div>
                        <hr/>
                        <div className="space-y-2">
                            <h4 className="leading-none font-medium">Ticket Class</h4>
                        </div>
                        <div className="grid gap-2">
                            <div className="w-full">
                                <Button
                                    variant={flightClassCode === "M" ? "default" : "outline"}
                                    onClick={economy}
                                    className={cn(
                                        "w-full",
                                        flightClassCode !== "M" && "bg-transparent border-border text-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >Economy</Button>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    variant={flightClassCode === "C" ? "default" : "outline"}
                                    onClick={business}
                                    className={cn(
                                        flightClassCode !== "C" && "bg-transparent border-border text-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >Business</Button>

                                <Button
                                    variant={flightClassCode === "F" ? "default" : "outline"}
                                    onClick={firstClass}
                                    className={cn(
                                        flightClassCode !== "F" && "bg-transparent border-border text-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >First Class</Button>
                            </div>

                        </div>
                    </div>
                </PopoverContent>
            </Popover>
            {/*
                <div className="absolute right-1 top-1/2 -translate-y-1/2 z-10 hidden xl:block">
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
            */}

        </div>

    )
}

















