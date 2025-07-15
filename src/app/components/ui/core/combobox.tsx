"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { SEARCH_BAR_START_LEFT_PADDING } from "~/lib/constants"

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
    onSelect?: () => void;
}

export function Combobox({searchInputText, heading, buttonWidth, isActive, onActivate, onSelect}: ComboboxProps) {
    const [open, setOpen] = React.useState(false)
    const [value, setValue] = React.useState("")

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    onClick={() => {
                        onActivate?.();
                    }}
                    data-empty={value === '' || !value}
                    variant="searchBar"
                    size="default"
                    aria-expanded={open}
                    style={{ width: `${buttonWidth}px` }}
                    className={cn(
                        `flex flex-col items-start gap-0.3 h-full ${SEARCH_BAR_START_LEFT_PADDING} pr-6 justify-between`,
                        isActive
                            ? "bg-primary shadow-md rounded-full"
                            : "bg-transparent hover:bg-[var(--muted-searchbar)]"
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
                                        onSelect?.();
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
