"use client";

import type {SearchParams} from "next/dist/server/request/search-params";
import { Combobox } from "~/app/components/ui/core/combobox";
import { DatePicker } from "~/app/components/ui/core/date-picker";
import { VerticalSeparator } from "~/app/components/ui/feature/vertical-separator";
import React, { useState } from "react";
import { cn } from "~/lib/utils";
import { FlightOptions } from "~/app/components/ui/feature/flight-search/flight-options";
import { SEARCH_BAR_START_LEFT_PADDING } from "~/lib/constants"
import { useActiveSection } from "~/app/hooks/useActiveSection";
import { useClickOutside } from "~/app/hooks/useClickOutside";
import { Popover } from "~/app/components/ui/core/popover";
import {AdditionsSelectionPopover} from "~/app/components/ui/feature/additions-selection-popover";
import {SearchButton} from "~/app/components/ui/feature/action-button";
import {MaxPriceDialog} from "~/app/components/ui/feature/max-price-dialog";
import {api} from "~/trpc/react";
import {z} from "zod";
import {tripTypeNameToId} from "~/server/mappers/tripTypes";
import type {TripTypeName} from "~/server/types/tripTypes";

interface SearchBarProps {
    className?: string;
    onSearch?: (query: SearchParams) => void;
}

export function SearchBar({ className, onSearch }: SearchBarProps){
    const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
    const searchBarRef = React.useRef<HTMLDivElement>(null);

    const [departureAirport, setDepartureAirport] = useState<string | null>(null);
    const [arrivalAirport, setArrivalAirport] = useState<string | null>(null);
    const [tripType, setTripType] = useState<TripTypeName>("return");
    const [company, setCompany] = useState("any");
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [numAdults, setNumAdults] = useState(1);
    const [numChildren, setNumChildren] = useState(0);
    const [numLayovers, setNumLayovers] = useState(0);
    const [ticketClass, setTicketClass] = useState(1);
    const [maxPrice, setMaxPrice] = useState<number | null>(null);

    const [departureOpen, setDepartureOpen] = React.useState(false);
    const [arrivalOpen, setArrivalOpen] = React.useState(false);
    const [startOpen, setStartOpen] = React.useState(false);
    const [endOpen, setEndOpen] = React.useState(false);
    const [additionsOpen, setAdditionsOpen] = React.useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const createFlightTracker = api.flightTrackers.create.useMutation();

    const {
        activeSection,
        toggleSection,
        clearSection,
    } = useActiveSection();

    useClickOutside({
        ref: searchBarRef,
        ignoreSelectors: [
            '[data-radix-popper-content-wrapper]',
            '[data-radix-select-content]',
            '[data-radix-popover-content]',
        ],
        onClickOutside: () => {
            clearSection();
            setActiveDropdown(null);
        },
    });

    const handleFlightTrackerSubmit = () => {
        if (!departureAirport) throw new Error("Missing departureAirport");
        if (!arrivalAirport) throw new Error("Missing arrivalAirport");
        if (!startDate) throw new Error("Missing startDate");
        if (!endDate) throw new Error("Missing endDate");
        if (maxPrice == null) throw new Error("Missing maxPrice");
        if (numAdults == null) throw new Error("Missing numAdults");
        if (numChildren == null) throw new Error("Missing numChildren");
        if (numLayovers == null) throw new Error("Missing numLayovers");
        if (!tripType) throw new Error("Missing tripType");
        if (ticketClass == null) throw new Error("Missing ticketClass");


        createFlightTracker.mutate({
            flyFrom: departureAirport,
            flyTo: arrivalAirport,
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
            price: maxPrice,
            adults: numAdults,
            children: numChildren,
            layover: numLayovers,
            currency: "DKK",
            tripTypeId: tripTypeNameToId[tripType],
            ticketClassId: ticketClass,
        }, {
            onSuccess: () => {
                // Reset search bar state
                setDepartureAirport(null);
                setArrivalAirport(null);
                setStartDate(null);
                setEndDate(null);
                setNumAdults(1);
                setNumChildren(0);
                setNumLayovers(0);
                setTicketClass(1);
                setMaxPrice(null);
                // Optionally: close dropdowns
                clearSection();
                setActiveDropdown(null);
            }
        });

        // TODO Insert a toast (sonner) so the user knows the operation was successful
    }

    const handleMaxPriceSubmit = (price: number) => {
        setMaxPrice(price);
        setIsDialogOpen(false);
    };

    const handleStartDateChange = (date: Date | null) => {
        const changedDate = startDate !== date

        if (endDate && date && endDate < date) {
            setEndDate(null);
        }

        setStartDate(date)

        if (changedDate && date !== null) {
            setStartOpen(false)
            toggleSection("endDate")
            setEndOpen(true)
        }
    }

    const handleEndDateChange = (date: Date | null) => {
        if (date && startDate && date < startDate) {
            setEndOpen(false);
            setStartDate(null);
            toggleSection("startDate");
            setStartOpen(true);
            setEndDate(date);
            return;
        }

        if (date === null) {
            setEndDate(null);
            return;
        }

        setEndOpen(false);
        setEndDate(date);
        toggleSection("additions")
        setAdditionsOpen(true);
    };


    const handleDepartureSelect = () => {
        toggleSection("arrival")
        setArrivalOpen(true)
    }

    const handleArrivalSelect = () => {
        toggleSection("startDate")
        setStartOpen(true)
    }

    return (
        <div className="w-full flex flex-col items-center max-w-4xl">
            <div className="w-full">
                <FlightOptions
                    className={`self-start ${SEARCH_BAR_START_LEFT_PADDING}`}
                    tripType={tripType}
                    company={company}
                    onTripTypeChange={setTripType}
                    onCompanyChange={setCompany}/>

                <div ref={searchBarRef} className={className}>
                    <div className={cn(
                        "flex h-14 items-center rounded-full bg-primary border-input",
                        activeSection ? "duration-300 ease-in-out bg-[var(--muted-searchbar)]" : "bg-primary"
                    )}>
                        {/*Departure Airport*/}
                        <div className="flex h-full">
                            <Combobox
                                searchInputText="Select Airport"
                                heading="Departure"
                                buttonWidth="165"
                                isActive={activeSection === "departure"}
                                onActivate={() => toggleSection("departure")}
                                onSelect={handleDepartureSelect}
                                selectedValue={departureAirport}
                                setSelectedValue={setDepartureAirport}
                                onOpenChange={setDepartureOpen}
                                isOpen={departureOpen}
                            />
                        </div>

                        <div>
                            <VerticalSeparator/>
                        </div>

                        {/*Arrival Airport*/}
                        <div className="flex h-full">
                            <Combobox
                                searchInputText="Select Airport"
                                heading="Arrival"
                                buttonWidth="165"
                                isActive={activeSection === "arrival"}
                                onActivate={() => toggleSection("arrival")}
                                onSelect={handleArrivalSelect}
                                selectedValue={arrivalAirport}
                                setSelectedValue={setArrivalAirport}
                                onOpenChange={setArrivalOpen}
                                isOpen={arrivalOpen}
                            />
                        </div>

                        <div>
                            <VerticalSeparator/>
                        </div>

                        {/*Start date*/}
                        <div className="flex h-full">
                            <DatePicker
                                heading="Start"
                                isActive={activeSection === "startDate"}
                                onActivate={() => toggleSection("startDate")}
                                selectedDate={startDate}
                                onDateChange={handleStartDateChange}
                                onOpenChange={setStartOpen}
                                isOpen={startOpen}
                                monthRender={startDate}
                            />
                        </div>

                        <div>
                            <VerticalSeparator/>
                        </div>

                        {/*End date*/}
                        <div className="flex h-full">
                            <DatePicker
                                heading="End"
                                isActive={activeSection === "endDate"}
                                onActivate={() => toggleSection("endDate")}
                                selectedDate={endDate}
                                onDateChange={handleEndDateChange}
                                onOpenChange={setEndOpen}
                                isOpen={endOpen}
                                monthRender={endDate ? endDate : startDate}
                            />
                        </div>

                        <div>
                            <VerticalSeparator/>
                        </div>

                        {/*Additional information such as amount of travelers and flight class*/}
                        {/* Combined: PassengerPopover with embedded SearchButton */}
                        <div className="relative flex items-center h-full flex-grow">
                            <AdditionsSelectionPopover
                                isActive={activeSection === "additions"}
                                onActivate={() => toggleSection("additions")}
                                selectedAdults={numAdults}
                                setSelectedAdults={setNumAdults}
                                selectedChildren={numChildren}
                                setSelectedChildren={setNumChildren}
                                selectedLayovers={numLayovers}
                                setSelectedLayovers={setNumLayovers}
                                selectedTicketClass={ticketClass}
                                setSelectedTicketClass={setTicketClass}
                                onOpenChange={setAdditionsOpen}
                                isOpen={additionsOpen}
                                onSearchClick={() => setIsDialogOpen(true)}
                            />
                        </div>
                        <MaxPriceDialog
                            open={isDialogOpen}
                            onOpenChange={setIsDialogOpen}
                            onSubmit={(price) => {
                                handleMaxPriceSubmit(price)
                                handleFlightTrackerSubmit()
                            }}
                        />
                    </div>

                </div>
            </div>
        </div>

    );
}
