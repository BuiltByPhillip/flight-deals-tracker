"use client";

import type {SearchParams} from "next/dist/server/request/search-params";
import { Popover, PopoverTrigger, PopoverContent } from "~/app/components/ui/popover";
import { Input } from "~/app/components/ui/input";
import { Combobox } from "~/app/components/ui/combobox";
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

interface DestinationInputProps {
    searchInputText: string;
}

function DestinationInput({searchInputText}: DestinationInputProps) {
    const [value, setValue] = useState("");
    const [open, setOpen] = useState(false);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Input
                    placeholder={searchInputText}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
            </PopoverTrigger>
            <PopoverContent className="w-72">
                {/* You can put suggestions or a list here */}
                <ul className="space-y-2">
                    <li className="hover:bg-accent px-2 py-1 rounded">Paris, France</li>
                    <li className="hover:bg-accent px-2 py-1 rounded">New York, USA</li>
                    <li className="hover:bg-accent px-2 py-1 rounded">Tokyo, Japan</li>
                </ul>
            </PopoverContent>
        </Popover>
    );
}

export function SearchBar({ className, onSearch }: SearchBarProps){
    return (
        <div className={`w-full max-w-3xl ${className}`}>
            <div className="flex rounded-full bg-primary border border-input shadow-sm overflow-hidden">
                <Combobox searchInputText={"Select Airport"}/>
                <Combobox searchInputText={"Select Airport"}/>
            </div>

        </div>
    );
}
