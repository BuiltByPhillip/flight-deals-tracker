"use client"


import {Button} from "~/app/components/ui/core/button";
import {Combobox} from "~/app/components/ui/core/combobox";
import {useSearchBarState} from "~/app/components/ui/feature/search-bar/state";
import {HorizontalSeparator} from "~/app/components/ui/feature/seperator/horizontal-separator";
import {DatePicker} from "~/app/components/ui/core/date-picker";
import {AdditionsSelectionPopover} from "~/app/components/ui/feature/additions-selection-popover";
import {VerticalSeparator} from "~/app/components/ui/feature/seperator/vertical-separator";
import {Input} from "~/app/components/ui/feature/input";
import {CurrencyDropdown} from "~/app/components/ui/feature/currency-dropdown";
import {useState} from "react";

type SectionName = "departure" | "arrival" | "startDate" | "endDate" | "additions";

interface SearchBarMobileProps {
    s: ReturnType<typeof useSearchBarState>
}

export function SearchBarMobile({s}: SearchBarMobileProps) {
    const [openDropdown, setOpenDropdown] = useState<SectionName | null>(null);

    return (
        <div className="w-full mx-auto px-4 min-w-sm max-w-md md:min-w-md md:max-w-lg lg:min-w-lg lg:max-w-xl xl:min-w-xl xl:max-w-2xl">
            <div className="flex flex-col bg-card py-1 rounded-3xl min-h-[400px] md:min-h-[450px] [--sb-field-h:52px] sm:[--sb-field-h:56px] md:[--sb-field-h:60px] lg:[--sb-field-h:64px] xl:[--sb-field-h:68px]">
                {/* Top section*/}
                <div className="w-full h-full mt-2">

                    {/* Departure input */}
                    <div className="mx-3 h-[var(--sb-field-h)]">
                        <Combobox
                            searchInputText={"Select Airport"}
                            heading={"Departure"}
                            selectedValue={s.departureAirport}
                            setSelectedValue={s.setDepartureAirport}
                            onOpenChange={(open) => setOpenDropdown(open ? "departure" : null)}
                            isOpen={openDropdown === "departure"}
                            isDeparture={true}
                        />
                    </div>

                    <HorizontalSeparator/>

                    {/* Arrival input */}
                    <div className="mx-3 h-[var(--sb-field-h)]">
                        <Combobox
                            searchInputText={"Select Airport"}
                            heading={"Arrival"}
                            selectedValue={s.arrivalAirport}
                            setSelectedValue={s.setArrivalAirport}
                            onOpenChange={(open) => setOpenDropdown(open ? "arrival" : null)}
                            isOpen={openDropdown === "arrival"}
                            isDeparture={false}
                        />
                    </div>

                    <HorizontalSeparator/>

                    {/* Travel dates row */}
                    <div className="grid grid-cols-[1fr_auto_1fr] mx-3">
                        {/* Start Date input */}
                        <div className="grid col-span-1 h-[var(--sb-field-h)]">
                            <DatePicker
                                heading={"Start"}
                                selectedDate={s.startDate}
                                onDateChange={s.handleStartDateChange}
                                monthRender={s.startDate}
                            />
                        </div>

                        <VerticalSeparator className="my-2"/>

                        {/* Return Date input */}
                        <div className="grid col-span-1 h-[var(--sb-field-h)]">
                            <DatePicker
                                heading={"Return"}
                                selectedDate={s.endDate}
                                onDateChange={s.handleEndDateChange}
                                monthRender={s.endDate}
                            />
                        </div>
                    </div>

                    <HorizontalSeparator/>

                    {/* Additions and price row */}
                    <div className="grid grid-cols-[1fr_auto_1fr] mx-3">
                        <div className="col-span-1 h-[var(--sb-field-h)]">
                            <AdditionsSelectionPopover
                                selectedAdults={s.numAdults}
                                setSelectedAdults={s.setNumAdults}
                                selectedChildren={s.numChildren}
                                setSelectedChildren={s.setNumChildren}
                                selectedLayovers={s.numLayovers}
                                setSelectedLayovers={s.setNumLayovers}
                                selectedTicketClass={s.ticketClass}
                                setSelectedTicketClass={s.setTicketClass}
                            />
                        </div>

                        <VerticalSeparator className="my-2"/>

                        <div className="flex items-center col-span-1">
                            <div className="relative w-full h-[var(--sb-field-h)]">
                                <Input
                                    type="number"
                                    min={0}
                                    value={s.price}
                                    onChange={(e) => s.setPrice(e.target.value)}
                                    placeholder="Max price per person"
                                    className="w-full py-4" // give padding on the right so text doesn't overlap dropdown
                                />
                                <div className="absolute inset-y-0 right-2 flex items-center">
                                    <CurrencyDropdown
                                        value={s.currency}
                                        onChange={s.setCurrency}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="flex justify-center w-full pb-4 px-4">
                    <Button
                        variant="searchIcon"
                        className="w-full bg-brand py-5"
                    >
                        Search
                    </Button>
                </div>
            </div>
        </div>
    );
}