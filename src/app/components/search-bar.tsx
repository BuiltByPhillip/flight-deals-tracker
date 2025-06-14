"use client";

import type {SearchParams} from "next/dist/server/request/search-params";

interface SearchBarProps {
    className?: string;
    onSearch?: (query: SearchParams) => void;
}

interface TravelSearchParams {
    departureAirport: string;
    destinationAirport: string;
    startDate: Date;
    endDate: Date;
    travelers: number;
}

export function SearchBar({ className, onSearch }: SearchBarProps){
    return (
        <div className={className}>
            {/* Your search bar UI here */}
            <input type="text" placeholder="Where are you going?" />
        </div>
    );
}
