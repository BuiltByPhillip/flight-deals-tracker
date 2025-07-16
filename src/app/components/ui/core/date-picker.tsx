"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "~/lib/utils"
import { Button } from "./button"
import { Calendar } from "./calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "./popover"

interface DatePickerProps {
    heading: string;
    selectedDate: Date | null;
    onDateChange: (date: Date | null) => void;
    minDate?: Date | null;
    isActive?: boolean;
    onActivate?: () => void;
}

export function DatePicker({heading, selectedDate, onDateChange, minDate, isActive, onActivate}: DatePickerProps) {

    if (!minDate) {
        minDate = new Date();
    }

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    onClick={onActivate}
                    variant="searchBar"
                    data-empty={!selectedDate}
                    className={cn(
                        "flex flex-col gap-0.3 pl-6 pr-6 h-full items-start justify-start justify-center min-w-[121px]",
                        isActive
                            ? "bg-primary shadow-md rounded-full"
                            : "bg-transparent hover:bg-[var(--muted-searchbar)]"
                    )}
                >
                    <span className="text-sm text-primary-foreground">{heading}</span>
                    {selectedDate ? format(selectedDate, "dd MMMM") : <span>Pick a date</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="single"
                    selected={selectedDate ?? undefined}
                    onSelect={(date) => {onDateChange(date ?? null)}}
                    disabled={date => minDate ? date < minDate : false} />
            </PopoverContent>
        </Popover>
    )
}