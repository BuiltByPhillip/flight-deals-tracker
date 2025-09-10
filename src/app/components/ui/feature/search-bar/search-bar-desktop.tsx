"use client";

import React, { useState } from "react";
import { cn } from "~/lib/utils";
import { Combobox } from "~/app/components/ui/core/combobox";
import { DatePicker } from "~/app/components/ui/core/date-picker";
import { VerticalSeparator } from "~/app/components/ui/feature/seperator/vertical-separator";
import { FlightOptions } from "~/app/components/ui/feature/flight-search/flight-options";
import { AdditionsSelectionPopover } from "~/app/components/ui/feature/additions-selection-popover";
import { MaxPriceDialog } from "~/app/components/ui/feature/max-price-dialog";
import { useClickOutside } from "~/app/hooks/useOutsideClick";
import { useSearchBarState } from "./state";

type SectionName = "departure" | "arrival" | "startDate" | "endDate" | "additions";

interface SearchBarDesktopProps {
    s: ReturnType<typeof useSearchBarState>
}


export function SearchBarDesktop({s}: SearchBarDesktopProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<SectionName | null>(null);

    const advanceToSection = (section: SectionName) => {
        if (s.activeSection !== section) s.toggleSection(section);
        setOpenDropdown(section);
    };

    useClickOutside({
        ref: s.searchBarRef,
        ignoreSelectors: [
            '[data-radix-popper-content-wrapper]',
            '[data-radix-select-content]',
            '[data-radix-popover-content]',
        ],
        onClickOutside: () => {
            s.clearSection();
            setOpenDropdown(null);
        },
    });

    return (
        <div className="w-full flex flex-col items-center max-w-4xl">
            <div className="w-full">
                <FlightOptions
                    className="self-start pl-4 hidden"
                    tripType={s.tripType}
                    company={s.company}
                    onTripTypeChange={s.setTripType}
                    onCompanyChange={s.setCompany}
                />

                <div ref={s.searchBarRef}>
                    <div className={cn(
                        "flex h-14 items-center rounded-full border-input",
                        s.activeSection ? "duration-300 ease-in-out bg-[var(--muted-searchbar)]" : "bg-card"
                    )}>
                        {/* Departure */}
                        <div className="flex h-full pl-6">
                            <Combobox
                                searchInputText="Select Airport"
                                heading="Departure"
                                isActive={s.activeSection === "departure"}
                                onActivate={() => s.toggleSection("departure")}
                                onSelect={() => advanceToSection("arrival")}
                                selectedValue={s.departureAirport}
                                setSelectedValue={s.setDepartureAirport}
                                onOpenChange={(open) => setOpenDropdown(open ? "departure" : null)}
                                isOpen={openDropdown === "departure"}
                                isDeparture={true}
                            />
                        </div>

                        <VerticalSeparator />

                        {/* Arrival */}
                        <div className="flex h-full">
                            <Combobox
                                searchInputText="Select Airport"
                                heading="Arrival"
                                isActive={s.activeSection === "arrival"}
                                onActivate={() => s.toggleSection("arrival")}
                                onSelect={() => advanceToSection("startDate")}
                                selectedValue={s.arrivalAirport}
                                setSelectedValue={s.setArrivalAirport}
                                onOpenChange={(open) => setOpenDropdown(open ? "arrival" : null)}
                                isOpen={openDropdown === "arrival"}
                                isDeparture={false}
                            />
                        </div>

                        <VerticalSeparator />

                        {/* Start date */}
                        <div className="flex h-full">
                            <DatePicker
                                heading="Start"
                                isActive={s.activeSection === "startDate"}
                                onActivate={() => s.toggleSection("startDate")}
                                selectedDate={s.startDate}
                                onDateChange={(date) => {
                                    const changedDate = s.startDate !== date;
                                    if (s.endDate && date && s.endDate < date) s.setEndDate(null);
                                    s.setStartDate(date);
                                    if (changedDate && date) advanceToSection("endDate");
                                }}
                                onOpenChange={(open) => setOpenDropdown(open ? "startDate" : null)}
                                isOpen={openDropdown === "startDate"}
                                monthRender={s.startDate}
                            />
                        </div>

                        <VerticalSeparator />

                        {/* Return date */}
                        <div className="flex h-full">
                            <DatePicker
                                heading="Return"
                                isActive={s.activeSection === "endDate"}
                                onActivate={() => s.toggleSection("endDate")}
                                selectedDate={s.endDate}
                                onDateChange={(date) => {
                                    if (date && s.startDate && date < s.startDate) {
                                        s.setStartDate(null);
                                        s.toggleSection("startDate");
                                        advanceToSection("startDate");
                                        s.setEndDate(date);
                                        return;
                                    }
                                    if (!date) return s.setEndDate(null);
                                    s.setEndDate(date);
                                    advanceToSection("additions");
                                }}
                                onOpenChange={(open) => setOpenDropdown(open ? "endDate" : null)}
                                isOpen={openDropdown === "endDate"}
                                monthRender={s.endDate ?? s.startDate}
                            />
                        </div>

                        <VerticalSeparator />

                        {/* Additions */}
                        <div className="relative flex items-center h-full flex-grow">
                            <AdditionsSelectionPopover
                                isActive={s.activeSection === "additions"}
                                onActivate={() => s.toggleSection("additions")}
                                selectedAdults={s.numAdults}
                                setSelectedAdults={s.setNumAdults}
                                selectedChildren={s.numChildren}
                                setSelectedChildren={s.setNumChildren}
                                selectedLayovers={s.numLayovers}
                                setSelectedLayovers={s.setNumLayovers}
                                selectedTicketClass={s.ticketClass}
                                setSelectedTicketClass={s.setTicketClass}
                                onOpenChange={(open) => setOpenDropdown(open ? "additions" : null)}
                                isOpen={openDropdown === "additions"}
                                onSearchClick={() => setIsDialogOpen(true)}
                            />
                        </div>

                        <MaxPriceDialog
                            open={isDialogOpen}
                            s={s}
                            onOpenChange={setIsDialogOpen}
                            onSubmit={(price, currency) => {
                                setIsDialogOpen(false);
                                s.handleFlightTrackerSubmit(price, currency, () => {
                                    s.clearSection();
                                    setOpenDropdown(null);
                                });
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
