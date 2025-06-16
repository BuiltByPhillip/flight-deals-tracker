"use client";

import type {SearchParams} from "next/dist/server/request/search-params";
import { Popover, PopoverTrigger, PopoverContent } from "~/app/components/ui/popover";
import { Input } from "~/app/components/ui/input";
import { Combobox } from "~/app/components/ui/combobox";
import { DatePicker } from "~/app/components/ui/date-picker";
import { useState } from "react";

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

                <div className="flex h-full">
                    <Combobox searchInputText={"Select Airport"}/>
                </div>

                <div className="flex h-full">
                    <Combobox searchInputText={"Select Airport"}/>
                </div>

                <div className="flex h-full">
                    <DatePicker></DatePicker>
                </div>

                <div className="flex h-full">
                    <DatePicker></DatePicker>
                </div>

            </div>

        </div>
    );
}
