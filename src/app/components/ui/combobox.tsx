"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "~/lib/utils"
import { Button } from "./button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "./command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "./popover"

const airports = [
    {
        value: "copenhagen",
        label: "Copenhagen",
    },
    {
        value: "aalborg",
        label: "Aalborg",
    },
    {
        value: "milano",
        label: "Milano",
    },
    {
        value: "venice",
        label: "Venice",
    },
    {
        value: "miami",
        label: "Miami",
    },
]

interface ComboboxProps {
    searchInputText: string;
    heading: string;
    buttonWidth: string;
    isActive?: boolean;
    onActivate?: () => void;
}

export function Combobox({searchInputText, heading, buttonWidth, isActive, onActivate}: ComboboxProps) {
    const [open, setOpen] = React.useState(false)
    const [value, setValue] = React.useState("")

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    onFocus={onActivate}
                    data-empty={value === '' || !value}
                    variant="searchBar"
                    size="default"
                    aria-expanded={open}
                    className={cn(
                        "flex flex-col items-start gap-0.3 h-full pl-6 pr-6 justify-between data-[empty=true]:text-muted-foreground",
                        'w-[${buttonWidth}px]',
                        isActive
                            ? "bg-primary shadow-md rounded-full"
                            : "bg-transparent hover:bg-secondary/30"
                    )}
                >
                    {/* Header */}
                    <span className="text-sm text-primary-foreground">{heading}</span>

                    {/* Value */}
                    {value
                        ? airports.find((airport) => airport.value === value)?.label
                        : searchInputText}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0 !border-none">
                <Command>
                    <CommandInput placeholder={searchInputText} className="h-9" />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup>
                            {airports.map((framework) => (
                                <CommandItem
                                    key={framework.value}
                                    value={framework.value}
                                    onSelect={(currentValue) => {
                                        setValue(currentValue === value ? "" : currentValue)
                                        setOpen(false)
                                    }}
                                >
                                    {framework.label}
                                    <Check
                                        className={cn(
                                            "ml-auto",
                                            value === framework.value ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}
