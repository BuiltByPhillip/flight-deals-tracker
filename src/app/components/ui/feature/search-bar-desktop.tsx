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
import {AdditionsSelectionPopover} from "~/app/components/ui/feature/additions-selection-popover";
import { toast } from "sonner";
import {MaxPriceDialog} from "~/app/components/ui/feature/max-price-dialog";
import {api} from "~/trpc/react";
import {z} from "zod";
import {tripTypeNameToId} from "~/server/mappers/tripTypes";
import type {TripTypeName} from "~/server/types/tripTypes";
import {useUser} from "@clerk/nextjs";

interface SearchBarProps {
    className?: string;
    onSearch?: (query: SearchParams) => void;
}

export function SearchBarDesktop({ className, onSearch }: SearchBarProps){
    type SectionName = "departure" | "arrival" | "startDate" | "endDate" | "additions";

    const { isSignedIn } = useUser();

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

    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const [openDropdown, setOpenDropdown] = useState<null | "departure" | "arrival" | "startDate" | "endDate" | "additions">(null);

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

    const resetSearchState = () => {
        setDepartureAirport(null);
        setArrivalAirport(null);
        setStartDate(null);
        setEndDate(null);
        setNumAdults(1);
        setNumChildren(0);
        setNumLayovers(0);
        setTicketClass(1);
        setMaxPrice(null);
        clearSection();
        setOpenDropdown(null);
    };

    const flightTrackerSchema = z.object({
        flyFrom: z.string({
            required_error: "Departure airport is required",
            invalid_type_error: "Departure airport must be a valid airport"
        }).min(1),
        flyTo: z.string({
            required_error: "Arrival airport is required",
            invalid_type_error: "Arrival airport must be a valid airport"
        }).min(1, "Arrival airport is required"),
        startDate: z.string({
            required_error: "Start date is required",
            invalid_type_error: "Start date must be a valid date string"
        }).datetime("Start date must be a valid ISO string"),
        endDate: z.string({
            required_error: "End date is required",
            invalid_type_error: "End date must be a valid date string"
        }).datetime("End date must be a valid ISO string"),
        price: z.number({
            required_error: "Price is required",
            invalid_type_error: "The price MUST be a number"
        }),
        adults: z.number().min(1),
        children: z.number().min(0),
        layover: z.number().min(0),
        currency: z.string().min(3).max(3),
        tripTypeId: z.number(),
        ticketClassId: z.number(),
    });


    const handleFlightTrackerSubmit = (price: number, currency: string) => {
        const payload = {
            flyFrom: departureAirport,
            flyTo: arrivalAirport,
            startDate: startDate?.toISOString(),
            endDate: endDate?.toISOString(),
            price: price, // We have to add this directly, since the setMaxPrice is async
            adults: numAdults,
            children: numChildren,
            layover: numLayovers,
            currency: currency,
            tripTypeId: tripTypeNameToId[tripType],
            ticketClassId: ticketClass,
        };

        const result = flightTrackerSchema.safeParse(payload);

        if (!isSignedIn) {
            toast.error("You have to be logged in to submit a flight tracker!");
            return;
        }

        if (!result.success) {
            const errors = result.error.flatten().fieldErrors;
            const firstFieldWithError = Object.keys(errors)[0];
            const key = firstFieldWithError as keyof typeof errors;
            const firstMessage = errors[key]?.[0];

            toast.error(firstMessage ?? "Missing or invalid input. Please review your selections.");

            return;
        }


        createFlightTracker.mutate(result.data, { onSuccess: resetSearchState });
        toast("Flight tracker was successfully saved!")
    }

    const handleStartDateChange = (date: Date | null) => {
        const changedDate = startDate !== date

        if (endDate && date && endDate < date) {
            setEndDate(null);
        }

        setStartDate(date)

        if (changedDate && date !== null) {
            advanceToSection("endDate")
        }
    }

    const handleEndDateChange = (date: Date | null) => {
        if (date && startDate && date < startDate) {
            setStartDate(null);
            advanceToSection("startDate")
            setEndDate(date);
            return;
        }

        if (date === null) {
            setEndDate(null);
            return;
        }

        setEndDate(date);
        advanceToSection("additions")
    };

    const advanceToSection = (section: SectionName) => {
        toggleSection(section)
        setOpenDropdown(section)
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
                                onSelect={() => advanceToSection("arrival")}
                                selectedValue={departureAirport}
                                setSelectedValue={setDepartureAirport}
                                onOpenChange={(open) => setOpenDropdown(open ? "departure" : null)}
                                isOpen={openDropdown === "departure"}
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
                                onSelect={() => advanceToSection("startDate")}
                                selectedValue={arrivalAirport}
                                setSelectedValue={setArrivalAirport}
                                onOpenChange={(open) => setOpenDropdown(open ? "arrival" : null)}
                                isOpen={openDropdown === "arrival"}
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
                                onOpenChange={(open) => setOpenDropdown(open ? "startDate" : null)}
                                isOpen={openDropdown === "startDate"}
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
                                onOpenChange={(open) => setOpenDropdown(open ? "endDate" : null)}
                                isOpen={openDropdown === "endDate"}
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
                                onOpenChange={(open) => setOpenDropdown(open ? "additions" : null)}
                                isOpen={openDropdown === "additions"}
                                onSearchClick={() => setIsDialogOpen(true)}
                            />
                        </div>
                        <MaxPriceDialog
                            open={isDialogOpen}
                            onOpenChange={setIsDialogOpen}
                            onSubmit={(price, currency) => {
                                setIsDialogOpen(false)
                                handleFlightTrackerSubmit(price, currency)
                            }}
                        />
                    </div>

                </div>
            </div>
        </div>

    );
}
