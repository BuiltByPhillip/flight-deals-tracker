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
import {PassengerSelectionPopover} from "~/app/components/ui/feature/passenger-selection-popover";
import {SearchButton} from "~/app/components/ui/feature/action-button";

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
    const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
    const searchBarRef = React.useRef<HTMLDivElement>(null);
    const [tripType, setTripType] = useState("return")
    const [company, setCompany] = useState("any")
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

    return (
        <div ref={searchBarRef} className={`w-full max-w-4xl ${className}`}>
            <FlightOptions
                className={SEARCH_BAR_START_LEFT_PADDING}
                tripType={tripType}
                company={company}
                onTripTypeChange={setTripType}
                onCompanyChange={setCompany}
                activeSection={activeDropdown}
                onActiveSectionChange={setActiveDropdown}/>
            <div className={cn(
                "flex h-14 items-center rounded-full bg-primary border-input",
                activeSection ? "duration-300 ease-in-out bg-[var(--muted-searchbar)]" : "bg-primary"
            )}>
                {/*Departure Airport*/}
                <div className="flex h-full">
                    <Combobox
                        searchInputText="Select Airport"
                        heading="Departure"
                        buttonWidth="190"
                        isActive={activeSection === "departure"}
                        onActivate={() => toggleSection("departure")}
                        onSelect={clearSection}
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
                        buttonWidth="190"
                        isActive={activeSection === "arrival"}
                        onActivate={() => toggleSection("arrival")}
                        onSelect={clearSection}
                    />
                </div>

                <div>
                    <VerticalSeparator/>
                </div>

                {/*Start date*/}
                <div className="flex h-full">
                    <DatePicker
                        heading="Start"
                        minButtonWidth="105"
                        maxButtonWidth="121"
                        isActive={activeSection === "startDate"}
                        onActivate={() => toggleSection("startDate")}
                    />
                </div>

                <div>
                    <VerticalSeparator/>
                </div>

                {/*End date*/}
                <div className="flex h-full">
                    <DatePicker
                        heading="End"
                        minButtonWidth="105"
                        maxButtonWidth="121"
                        isActive={activeSection === "endDate"}
                        onActivate={() => toggleSection("endDate")}
                    />
                </div>

                <div>
                    <VerticalSeparator/>
                </div>

                {/*Additional information such as amount of travelers and flight class*/}
                <div className="flex h-full">
                    <PassengerSelectionPopover
                        isActive={activeSection === "additions"}
                        onActivate={() => toggleSection("additions")}
                    />
                </div>

                <div className="ml-auto px-1">
                    <SearchButton className="group h-12 w-12 hover:w-24"/>
                </div>

            </div>

        </div>
    );
}
