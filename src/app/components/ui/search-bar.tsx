"use client";

import type {SearchParams} from "next/dist/server/request/search-params";
import { Combobox } from "~/app/components/ui/combobox";
import { DatePicker } from "~/app/components/ui/date-picker";
import VerticalSeparator from "~/app/components/ui/vertical-separator";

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
    return (
        <div className={`w-full max-w-4xl ${className}`}>
            <div className="flex h-14 items-center rounded-full bg-primary border-input shadow-sm overflow-hidden">

                {/*Departure Airport*/}
                <div className="flex h-full">
                    <Combobox searchInputText={"Select Airport"} heading={"Departure"} minButtonWidth={"150"}/>
                </div>

                <div>
                    <VerticalSeparator/>
                </div>

                {/*Arrival Airport*/}
                <div className="flex h-full">
                    <Combobox searchInputText={"Select Airport"} heading={"Arrival"} minButtonWidth={"150"}/>
                </div>

                <div>
                    <VerticalSeparator/>
                </div>

                {/*Start date*/}
                <div className="flex h-full">
                    <DatePicker heading={"Start"} minButtonWidth={"105"} maxButtonWidth={"121"}/>
                </div>

                <div>
                    <VerticalSeparator/>
                </div>

                {/*End date*/}
                <div className="flex h-full">
                    <DatePicker heading={"End"} minButtonWidth={"105"} maxButtonWidth={"121"}/>
                </div>

            </div>

        </div>
    );
}
