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
}

export function DatePicker({heading, minButtonWidth, maxButtonWidth}: DatePickerProps) {
    const [date, setDate] = React.useState<Date>()

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="searchBar"
                    data-empty={!date}
                    className={cn(`flex flex-col gap-0.3 pl-6 pr-6 h-full items-start data-[empty=true]:text-muted-foreground w-auto min-w-[${minButtonWidth}px] max-w-[${maxButtonWidth}px] justify-start justify-center`)}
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