"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "../../../lib/utils"
import { Button } from "../ui/button"
import { Calendar } from "../ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "../ui/popover"

interface DatePickerProps {
    heading: string;
    minButtonWidth: string;
    maxButtonWidth: string;
    isActive?: boolean;
    onActivate?: () => void;
}

export function DatePicker({heading, minButtonWidth, maxButtonWidth, isActive, onActivate}: DatePickerProps) {
    const [date, setDate] = React.useState<Date>()

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    onFocus={onActivate}
                    variant="searchBar"
                    data-empty={!date}
                    className={cn(
                        "flex flex-col gap-0.3 pl-6 pr-6 h-full items-start data-[empty=true]:text-muted-foreground w-auto justify-start justify-center",
                        'min-w-[${minButtonWidth}px] max-w-[${maxButtonWidth}px]',
                        isActive
                            ? "bg-primary shadow-md rounded-full"
                            : "bg-transparent hover:bg-secondary/30"
                    )}
                >
                    <span className="text-sm text-primary-foreground">{heading}</span>
                    {date ? format(date, "dd MMMM") : <span>Pick a date</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} disabled={date => date <= new Date()} />
            </PopoverContent>
        </Popover>
    )
}