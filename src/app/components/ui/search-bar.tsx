"use client";

import type {SearchParams} from "next/dist/server/request/search-params";
import { Combobox } from "~/app/components/ui/combobox";
import { DatePicker } from "~/app/components/ui/date-picker";
import VerticalSeparator from "~/app/components/ui/vertical-separator";
import React, {useState} from "react";
import {cn} from "~/lib/utils";
import {FlightOptions} from "~/app/components/ui/flight-search/flight-options";
import { SEARCH_BAR_START_LEFT_PADDING } from "~/lib/constants"

interface SearchBarProps {
    className?: string;
    onSearch?: (query: SearchParams) => void;
}

interface TravelSearchParams {
    startDate: Date;
    endDate: Date;
    travelers: number;
}

export function SearchBar({ className, onSearch }: SearchBarProps){
    const [activeSection, setActiveSection] = React.useState<string | null>(null);
    const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
    const searchBarRef = React.useRef<HTMLDivElement>(null);
    const [tripType, setTripType] = useState("return")
    const [passengers, setPassengers] = useState(1)
    const [company, setCompany] = useState("any")

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;

            if (
                searchBarRef.current &&
                !searchBarRef.current.contains(target) &&
                !target.closest('[data-radix-popper-content-wrapper]') &&
                !target.closest('[data-radix-select-content]') &&
                !target.closest('[data-radix-popover-content]')
            ) {
                setActiveSection(null);
                setActiveDropdown(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);


    return (
        <div ref={searchBarRef} className={`w-full max-w-4xl ${className}`}>
            <FlightOptions
                className={SEARCH_BAR_START_LEFT_PADDING}
                tripType={tripType}
                passengers={passengers}
                company={company}
                onTripTypeChange={setTripType}
                onPassengersChange={setPassengers}
                onCompanyChange={setCompany}
                activeSection={activeDropdown}
                onActiveSectionChange={setActiveDropdown}/>
            <div className={cn(
                "flex h-14 items-center rounded-full bg-primary border-input overflow-hidden",
                activeSection ? "duration-300 ease-in-out bg-[var(--muted-searchbar)]" : "bg-primary"
                )}>
                {/*Departure Airport*/}
                <div className="flex h-full">
                    <Combobox
                        searchInputText={"Select Airport"}
                        heading={"Departure"} buttonWidth={"200"}
                        isActive={activeSection === "departure"}
                        onActivate={() => setActiveSection((prev) => (prev === "departure" ? null : "departure"))}
                        onSelect={() => setActiveSection(null)}
                    />
                </div>

                <div>
                    <VerticalSeparator/>
                </div>

                {/*Arrival Airport*/}
                <div className="flex h-full">
                    <Combobox
                        searchInputText={"Select Airport"}
                        heading={"Arrival"} buttonWidth={"200"}
                        isActive={activeSection === "arrival"}
                        onActivate={() => setActiveSection((prev) => (prev === "arrival" ? null : "arrival"))}
                        onSelect={() => setActiveSection(null)}
                    />
                </div>

                <div>
                    <VerticalSeparator/>
                </div>

                {/*Start date*/}
                <div className="flex h-full">
                    <DatePicker
                        heading={"Start"}
                        minButtonWidth={"105"}
                        maxButtonWidth={"121"}
                        isActive={activeSection === "startDate"}
                        onActivate={() =>
                            setActiveSection((prev) => (prev === "startDate" ? null : "startDate"))}
                    />
                </div>

                <div>
                    <VerticalSeparator/>
                </div>

                {/*End date*/}
                <div className="flex h-full">
                    <DatePicker
                        heading={"End"}
                        minButtonWidth={"105"}
                        maxButtonWidth={"121"}
                        isActive={activeSection === "endDate"}
                        onActivate={() =>
                            setActiveSection((prev) => (prev === "endDate" ? null : "endDate"))}
                    />
                </div>

            </div>

        </div>
    );
}
