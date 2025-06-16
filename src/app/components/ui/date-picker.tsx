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

export function DatePicker() {
    const [date, setDate] = React.useState<Date>()

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="searchBar"
                    data-empty={!date}
                    className="h-full data-[empty=true]:text-muted-foreground w-auto min-w-[105px] max-w-[121px] justify-start text-left font-normal justify-center"
                >
                    {date ? format(date, "dd MMMM") : <span>Pick a date</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} disabled={date => date <= new Date()} />
            </PopoverContent>
        </Popover>
    )
}