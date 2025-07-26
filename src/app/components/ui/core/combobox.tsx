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
import {api} from "~/trpc/react";
import {ScrollArea} from "~/app/components/ui/core/scroll-area";
import {useVirtualizer} from "@tanstack/react-virtual";
import {useMemo, useRef} from "react";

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

    const { data: airports, isLoading, error } = api.airports.getFiltered.useQuery();

    const scrollRef = useRef<HTMLDivElement>(null)

    const virtualizer = useVirtualizer({
        count: airports?.length ?? 0,
        estimateSize: () => 40,
        getScrollElement: () => scrollRef.current,
    })


    const virtualItems = virtualizer?.getVirtualItems() ?? []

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
                        ? airports?.find((airport) => airport.value === value)?.label
                        : searchInputText}
                </Button>
            </PopoverTrigger>
            <PopoverContent forceMount className="w-[200px] p-0 !border-none">
                <Command>
                    <CommandInput placeholder={searchInputText} className="h-9" />
                    <div ref={scrollRef} className="max-h-[300px] overflow-auto">
                        <div
                            className="relative"
                            style={{height: `${virtualizer?.getTotalSize()}px`}}
                        >
                            {virtualItems.map((vItem) => {
                                const airport = airports?.[vItem.index];
                                if (!airport) return null;

                                return (
                                    <div
                                        className="absolute top-0 left-0 w-full"
                                        style={{transform: `translateY(${vItem.start}px)`,
                                                height: `${vItem.size}px`,
                                        }}
                                        key={vItem.key}
                                        data-index={vItem.index}
                                    >
                                        <CommandItem
                                            key={airport.value}
                                            value={airport.value}
                                            onSelect={(currentValue) => {
                                                setValue(currentValue === value ? "" : currentValue)
                                                setOpen(false)
                                                onSelect?.();
                                            }}
                                        >
                                            {airport.label}
                                            <Check
                                                className={cn(
                                                    "ml-auto",
                                                    value === airport.value ? "opacity-100" : "opacity-0"
                                                )}
                                            />
                                        </CommandItem>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </Command>
            </PopoverContent>
        </Popover>
    )
}
