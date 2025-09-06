"use client"


import {Button} from "~/app/components/ui/core/button";
import {Combobox} from "~/app/components/ui/core/combobox";
import {useSearchBarState} from "~/app/components/ui/feature/search-bar/state";
import {HorizontalSeparator} from "~/app/components/ui/feature/seperator/horizontal-separator";
import {DatePicker} from "~/app/components/ui/core/date-picker";
import {AdditionsSelectionPopover} from "~/app/components/ui/feature/additions-selection-popover";

interface SearchBarMobileProps {
    s: ReturnType<typeof useSearchBarState>
}

export function SearchBarMobile({s}: SearchBarMobileProps) {

    return (
        <div className="w-full mx-auto px-4 min-w-sm max-w-md md:min-w-md md:max-w-lg lg:min-w-lg lg:max-w-xl">
            <div className="flex flex-col bg-card py-1 rounded-3xl min-h-[400px] md:min-h-[450px]">
                {/* Top section*/}
                <div className="w-full h-full mt-2">
                    <div className="w-full">
                        <Combobox
                            searchInputText={"Select Airport"}
                            heading={"Departure"}
                            selectedValue={s.departureAirport}
                            setSelectedValue={s.setDepartureAirport}
                        />
                    </div>

                    <HorizontalSeparator/>

                    <div className="w-full">
                        <Combobox
                            searchInputText={"Select Airport"}
                            heading={"Arrival"}
                            selectedValue={s.arrivalAirport}
                            setSelectedValue={s.setArrivalAirport}
                        />
                    </div>

                    <HorizontalSeparator/>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid col-span-1">
                            <DatePicker
                                heading={"Start"}
                                selectedDate={s.startDate}
                                onDateChange={s.handleStartDateChange}
                                monthRender={s.startDate}
                            />
                        </div>
                        <div className="grid col-span-1">
                            <DatePicker
                                heading={"End"}
                                selectedDate={s.endDate}
                                onDateChange={s.handleEndDateChange}
                                monthRender={s.endDate}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <div className="grid col-span-1">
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
                        <div className="grid col-span-1">Target Price</div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex justify-center w-full pb-4 px-4">
                    <Button variant="searchIcon" className="w-full mx-10 bg-brand">Search</Button>
                </div>
            </div>
        </div>
    );
}