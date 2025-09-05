"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { SEARCH_BAR_START_LEFT_PADDING } from "~/lib/constants";
import { cn } from "~/lib/utils";
import { Button } from "./button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "./command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "./popover";
import { api } from "~/trpc/react";
import { useVirtualizer } from "@tanstack/react-virtual";

interface ComboboxProps {
    searchInputText: string;
    heading: string;
    isActive?: boolean;
    onActivate?: () => void;
    onSelect?: () => void;
    selectedValue: string | null;
    setSelectedValue: (val: string | null) => void;
    onOpenChange?: (open: boolean) => void;
    isOpen?: boolean;
}

export function Combobox({
                             searchInputText,
                             heading,
                             isActive,
                             onActivate,
                             onSelect,
                             selectedValue,
                             setSelectedValue,
                             onOpenChange,
                             isOpen,
                         }: ComboboxProps) {
    const [filteredOptions, setFilteredOptions] = React.useState<{ value: string; label: string }[]>([]);
    const [focusedIndex, setFocusedIndex] = React.useState(0);
    const [isKeyboardNav, setIsKeyboardNav] = React.useState(false);

    const { data: airports, isLoading, error } = api.airports.getFiltered.useQuery();

    // When data loads, set full list
    React.useEffect(() => {
        if (airports) {
            setFilteredOptions(airports.map((a) => ({ value: a.value, label: a.label })));
        }
    }, [airports]);

    const scrollRef = React.useRef<HTMLDivElement | null>(null);

    const virtualizer = useVirtualizer({
        count: filteredOptions.length,
        getScrollElement: () => scrollRef.current,
        estimateSize: () => 40,
    });

    const virtualItems = virtualizer.getVirtualItems();

    const handleSearch = (input: string) => {
        setIsKeyboardNav(false);
        if (!airports) return;
        const filtered = airports.filter((a) =>
            `${a.label} ${a.value}`.toLowerCase().includes(input.toLowerCase())
        );
        setFilteredOptions(filtered.map((a) => ({ value: a.value, label: a.label })));
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (!filteredOptions.length) return;

        switch (event.key) {
            case "ArrowDown":
                event.preventDefault();
                setIsKeyboardNav(true);
                setFocusedIndex((prev) => {
                    const newIndex = Math.min(prev + 1, filteredOptions.length - 1);
                    virtualizer.scrollToIndex(newIndex, { align: "center" });
                    return newIndex;
                });
                break;
            case "ArrowUp":
                event.preventDefault();
                setIsKeyboardNav(true);
                setFocusedIndex((prev) => {
                    const newIndex = Math.max(prev - 1, 0);
                    virtualizer.scrollToIndex(newIndex, { align: "center" });
                    return newIndex;
                });
                break;
            case "Enter":
                event.preventDefault();
                const current = filteredOptions[focusedIndex];
                if (current) {
                    setSelectedValue(current.value);
                    if (onOpenChange) {
                        onOpenChange(false);
                    }
                    onSelect?.();
                }
                break;
        }
    };

    // This is necessary for the list to work. And we have to use: useEffect since we are controlling the open/close state from the parent component
    React.useEffect(() => {
        if (isOpen && airports) {
            setFilteredOptions(airports.map((a) => ({ value: a.value, label: a.label })));
            setFocusedIndex(0);
            requestAnimationFrame(() => virtualizer.measure());
            if (onOpenChange) {
                onOpenChange(true);
            } // 🔁 ensure parent stays synced
        }
    }, [isOpen, airports]);

    return (
        <Popover
            open={isOpen}
            onOpenChange={onOpenChange}
        >
            <PopoverTrigger asChild>
                <Button
                    onClick={() => onActivate?.()}
                    data-empty={!selectedValue}
                    variant="searchBar"
                    size="default"
                    aria-expanded={isOpen}
                    className={cn(
                        `flex flex-col w-full items-start gap-0.3 h-full ${SEARCH_BAR_START_LEFT_PADDING} pr-6`,
                        isActive
                            ? "bg-primary shadow-md rounded-full"
                            : "bg-transparent hover:bg-[var(--muted-searchbar)]"
                    )}
                >
                    <span className="text-xs text-muted-foreground">{heading}</span>
                    {selectedValue ? (
                        <span className="text-foreground">
                            {airports?.find((a) => a.value === selectedValue)?.label}
                        </span>
                        ) : (
                        <span className="text-muted-foreground">
                            {searchInputText}
                        </span>
                        )}
                </Button>
            </PopoverTrigger>
            <PopoverContent forceMount className="w-[200px] p-0 !border-none">
                <Command shouldFilter={false} onKeyDown={handleKeyDown}>
                    <CommandInput
                        onValueChange={handleSearch}
                        placeholder={searchInputText}
                        className="h-9"
                    />
                    <CommandList
                        ref={scrollRef}
                        className="max-h-[300px] overflow-auto"
                        onMouseDown={() => setIsKeyboardNav(false)}
                        onMouseMove={() => setIsKeyboardNav(false)}
                    >
                        <CommandEmpty>
                            {isLoading ? "Loading..." : "No results found."}
                        </CommandEmpty>
                        <CommandGroup>
                            <div
                                style={{
                                    height: `${virtualizer.getTotalSize()}px`,
                                    position: "relative",
                                }}
                            >
                                {virtualItems.map((vItem) => {
                                    const option = filteredOptions[vItem.index];
                                    return (
                                        <CommandItem
                                            key={option?.value}
                                            value={option?.value}
                                            className={cn(
                                                "absolute top-0 left-0 w-full",
                                                focusedIndex === vItem.index && "bg-accent text-accent-foreground",
                                                isKeyboardNav &&
                                                focusedIndex !== vItem.index &&
                                                "aria-selected:bg-transparent aria-selected:text-primary"
                                            )}
                                            style={{
                                                transform: `translateY(${vItem.start}px)`,
                                                height: `${vItem.size}px`,
                                            }}
                                            disabled={isKeyboardNav}
                                            onMouseEnter={() => !isKeyboardNav && setFocusedIndex(vItem.index)}
                                            onMouseLeave={() => !isKeyboardNav && setFocusedIndex(-1)}
                                            onSelect={(val) => {
                                                const isDeselect = val === selectedValue;
                                                setSelectedValue(isDeselect ? null : val);

                                                if (!isDeselect) {
                                                    if (onOpenChange) {
                                                        onOpenChange(false);
                                                    }
                                                    onSelect?.();
                                                }
                                            }}
                                        >
                                            {option?.label}
                                            <Check
                                                className={cn(
                                                    "ml-auto",
                                                    selectedValue === option?.value ? "opacity-100" : "opacity-0"
                                                )}
                                            />
                                        </CommandItem>
                                    );
                                })}
                            </div>
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
