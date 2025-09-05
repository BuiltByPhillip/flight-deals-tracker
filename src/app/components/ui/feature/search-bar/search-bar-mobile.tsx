"use client"


import {Button} from "~/app/components/ui/core/button";
import {Combobox} from "~/app/components/ui/core/combobox";
import {useSearchBarState} from "~/app/components/ui/feature/search-bar/state";

interface SearchBarMobileProps {
    s: ReturnType<typeof useSearchBarState>
}

export function SearchBarMobile({s}: SearchBarMobileProps) {

    return (
        <div className="w-full px-4">
            <div className="flex flex-col justify-center items-center bg-card rounded-3xl h-[400px]">
                {/* Top section*/}
                <div className="w-full h-full">
                    <div className="w-full">
                        <Combobox
                            searchInputText={"Select Airport"}
                            heading={"Departure"}
                            selectedValue={s.departureAirport}
                            setSelectedValue={s.setDepartureAirport}
                        />
                    </div>
                    <div className="w-full">
                        <Combobox
                            searchInputText={"Select Airport"}
                            heading={"Arrival"}
                            selectedValue={s.arrivalAirport}
                            setSelectedValue={s.setArrivalAirport}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <div className="grid col-span-1">Start Date</div>
                        <div className="grid col-span-1">End Date</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 py-4">
                        <div className="grid col-span-1">Target Price</div>
                        <div className="grid col-span-1">Flight Type</div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex justify-center w-full pb-4">
                    <Button variant="searchIcon" className="w-full mx-10 bg-brand">Search</Button>
                </div>
            </div>
        </div>
    );
}