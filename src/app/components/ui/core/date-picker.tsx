"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { useState, useEffect } from "react"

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
    onOpenChange?: (open: boolean) => void;
    isOpen?: boolean;
    minDate?: Date | null;
    startDate?: Date | null; // For muting dates before start date in return date picker
    isActive?: boolean;
    onActivate?: () => void;
    monthRender?: Date | null;
    disabled?: boolean;
}

export function DatePicker({
                               heading,
                               selectedDate,
                               onDateChange,
                               onOpenChange,
                               isOpen,
                               minDate,
                               startDate,
                               isActive,
                               onActivate,
                               monthRender,
                               disabled}: DatePickerProps) {

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkIsMobile = () => {
            setIsMobile(window.innerWidth < 768 && 'ontouchstart' in window);
        };

        checkIsMobile();
        window.addEventListener('resize', checkIsMobile);

        return () => window.removeEventListener('resize', checkIsMobile);
    }, []);

    if (!minDate) {
        minDate = new Date();
    }

    return (
        <Popover open={disabled ? false : isOpen} onOpenChange={onOpenChange}>
            <PopoverTrigger asChild>
                <Button
                    onClick={onActivate}
                    variant="searchBar"
                    data-empty={!selectedDate}
                    disabled={disabled}
                    className={cn(
                        "flex flex-col gap-0.3 pr-6 h-full items-start rounded-2xl justify-start justify-center min-w-[121px]",
                        isActive
                            ? "bg-primary shadow-md rounded-full"
                            : "bg-transparent hover:bg-[var(--muted-searchbar)]",
                        disabled && "opacity-50 cursor-not-allowed hover:bg-transparent"
                    )}
                >
                    <div className="flex justify-between w-full items-center">
                        <div className="flex flex-col text-left">
                            <span className="text-xs text-muted-foreground">{heading}</span>
                            {selectedDate ? <span className="text-secondary-foreground">{format(selectedDate, "dd MMMM yyyy")}</span> : <span>Pick a date</span>}
                        </div>
                        <div>
                            {selectedDate ? null : <div><CalendarIcon/></div>}
                        </div>
                    </div>
                </Button>
            </PopoverTrigger>
            <PopoverContent className={cn(
                "p-2 bg-card",
                isMobile ? "w-screen max-w-sm border shadow-lg" : "w-auto p-0"
            )}>
                <Calendar
                    mode="single"
                    selected={selectedDate ?? undefined}
                    onSelect={(date) => {onDateChange(date ?? null)}}
                    disabled={date => minDate ? date < minDate : false}
                    modifiers={startDate ? {
                        beforeStart: (date) => startDate && date < startDate && (!minDate || date >= minDate)
                    } : undefined}
                    modifiersClassNames={startDate ? {
                        beforeStart: "text-muted-foreground opacity-50"
                    } : undefined}
                    defaultMonth={monthRender ? monthRender : new Date()}
                    showOutsideDays={false}
                    className={isMobile ? "text-lg mx-auto" : ""}
                />
            </PopoverContent>
        </Popover>
    )
}