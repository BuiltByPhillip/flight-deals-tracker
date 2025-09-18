"use client";

import * as React from "react";
import {Check, PlaneLanding, PlaneTakeoff} from "lucide-react";
import { cn } from "~/lib/utils";
import { Button } from "./button";
import { Input } from "../feature/input";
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
    onOpenChange: (open: boolean) => void;
    isOpen: boolean;
    isDeparture: boolean;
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
                             isDeparture,
                         }: ComboboxProps) {
    const [query, setQuery] = React.useState("");
    const [focusedIndex, setFocusedIndex] = React.useState(0);
    const [isKeyboardNav, setIsKeyboardNav] = React.useState(false);
    const [isFocused, setIsFocused] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const dropdownRef = React.useRef<HTMLDivElement>(null);
    const comboboxRef = React.useRef<HTMLDivElement>(null);

    const { data: airports, isLoading } = api.airports.getFiltered.useQuery();

    // Filter options
    const filteredOptions = React.useMemo(() => {
        if (!airports || query.trim().length === 0) return [];
        return airports
            .filter((a) =>
                `${a.name} ${a.iata} ${a.municipality}`.toLowerCase().includes(query.toLowerCase())
            )
            .slice(0, 10)
            .map((a) => ({ iata: a.iata, municipality: a.municipality, name: a.name }));
    }, [airports, query]);

    // Virtualization
    const scrollRef = React.useRef<HTMLDivElement>(null);
    const virtualizer = useVirtualizer({
        count: filteredOptions.length,
        getScrollElement: () => scrollRef.current,
        estimateSize: () => 40,
    });
    const virtualItems = virtualizer.getVirtualItems();

    // Show dropdown when there are options
    const shouldShowDropdown = query.trim().length > 0 && filteredOptions.length > 0 && !selectedValue;

    React.useEffect(() => {
        onOpenChange?.(shouldShowDropdown);
    }, [shouldShowDropdown, onOpenChange]);

    const handleInputChange = (value: string) => {
        setQuery(value);
        setIsKeyboardNav(false);
        if (selectedValue) {
            setSelectedValue(null);
        }
    };

    const handleSelect = (iata: string) => {
        setSelectedValue(iata);
        setQuery("");
        onSelect?.();
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (!shouldShowDropdown) return;

        switch (event.key) {
            case "ArrowDown":
                event.preventDefault();
                setIsKeyboardNav(true);
                setFocusedIndex((prev) => Math.min(prev + 1, filteredOptions.length - 1));
                break;
            case "ArrowUp":
                event.preventDefault();
                setIsKeyboardNav(true);
                setFocusedIndex((prev) => Math.max(prev - 1, 0));
                break;
            case "Enter":
                event.preventDefault();
                if (filteredOptions[focusedIndex]) {
                    handleSelect(filteredOptions[focusedIndex].iata);
                }
                break;
            case "Escape":
                event.preventDefault();
                setQuery("");
                inputRef.current?.blur();
                break;
        }
    };

    const handleFocus = () => {
        setIsFocused(true);
        if (!isActive) {
            onActivate?.();
        }
    };

    const handleBlur = () => {
        setIsFocused(false);
    };

    // Reset focus index when options change
    React.useEffect(() => {
        setFocusedIndex(0);
    }, [filteredOptions]);

    // Handle outside clicks to close dropdown
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (comboboxRef.current && !comboboxRef.current.contains(event.target as Node)) {
                if (shouldShowDropdown) {
                    onOpenChange?.(false);
                    setQuery("");
                    setIsFocused(false);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [shouldShowDropdown, onOpenChange]);

    return (
        <div className="relative w-full h-full" ref={comboboxRef}>
            <div
                className={cn(
                    "relative flex flex-col w-full h-full rounded-2xl overflow-hidden",
                    selectedValue ? "cursor-pointer" : "cursor-text",
                    isActive
                        ? "bg-primary shadow-md rounded-full"
                        : "bg-transparent",
                    (isFocused || (!selectedValue && !isActive)) && "hover:bg-[var(--muted-searchbar)]",
                    isFocused && !selectedValue && "bg-[var(--muted-searchbar)]"
                )}
                onClick={() => {
                    if (selectedValue) {
                        setSelectedValue(null);
                        setQuery("");
                    }
                    setTimeout(() => inputRef.current?.focus(), 10);
                }}
            >
                {selectedValue ? (
                    <div className="flex flex-col w-full items-start gap-0.5 h-full pl-4 pr-6 py-3">
                        <span className="text-xs text-muted-foreground">{heading}</span>
                        <div className="grid grid-cols-1 w-full">
                            <div className="flex justify-between">
                                <span className="text-foreground text-sm">
                                    {airports?.find((a) => a.iata === selectedValue)?.municipality}
                                </span>
                                <span className="text-foreground text-sm">
                                    {airports?.find((a) => a.iata === selectedValue)?.iata}
                                </span>
                            </div>
                            <span className="flex text-muted-foreground text-sm">
                                {isDeparture ? (
                                    <PlaneTakeoff className="mr-1 w-4 h-4" />
                                ) : (
                                    <PlaneLanding className="mr-1 w-4 h-4" />
                                )}
                                {airports?.find((a) => a.iata === selectedValue)?.name}
                            </span>
                        </div>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute top-2 right-2 h-4 w-4 p-0 opacity-60 hover:opacity-100"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedValue(null);
                                setQuery("");
                                setTimeout(() => inputRef.current?.focus(), 10);
                            }}
                        >
                            ×
                        </Button>
                    </div>
                ) : (
                    <div className="relative w-full h-full pt-4">
                        <span className="absolute left-4 top-4.5 text-xs font-medium text-muted-foreground z-10">{heading}</span>
                        <Input
                            ref={inputRef}
                            value={query}
                            onChange={(e) => handleInputChange(e.target.value)}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                            onKeyDown={handleKeyDown}
                            placeholder={searchInputText}
                            className="w-full h-full pr-6 border-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none text-foreground placeholder:text-muted-foreground rounded-2xl"
                        />
                    </div>
                )}
            </div>

            {/* Simple dropdown - no Popover conflicts */}
            {shouldShowDropdown && (
                <div
                    ref={dropdownRef}
                    className="absolute top-full left-0 right-0 z-50 mt-1 bg-popover border border-border rounded-lg shadow-md max-h-[300px] overflow-hidden"
                >
                    <div
                        ref={scrollRef}
                        className="max-h-[300px] overflow-auto p-1"
                        onMouseDown={() => setIsKeyboardNav(false)}
                        onMouseMove={() => setIsKeyboardNav(false)}
                    >
                        {isLoading ? (
                            <div className="px-2 py-1.5 text-sm text-muted-foreground">Loading...</div>
                        ) : filteredOptions.length === 0 ? (
                            <div className="px-2 py-1.5 text-sm text-muted-foreground">No results found</div>
                        ) : (
                            <div
                                style={{
                                    height: `${virtualizer.getTotalSize()}px`,
                                    position: "relative",
                                }}
                            >
                                {virtualItems.map((vItem) => {
                                    const option = filteredOptions[vItem.index];
                                    if (!option) return null;
                                    return (
                                        <div
                                            key={option.iata}
                                            className={cn(
                                                "absolute top-0 left-0 w-full px-2 py-1.5 cursor-pointer rounded text-sm flex items-center justify-between",
                                                focusedIndex === vItem.index
                                                    ? "bg-accent text-accent-foreground"
                                                    : "hover:bg-accent/50"
                                            )}
                                            style={{
                                                transform: `translateY(${vItem.start}px)`,
                                                height: `${vItem.size}px`,
                                            }}
                                            onMouseEnter={() => !isKeyboardNav && setFocusedIndex(vItem.index)}
                                            onClick={() => handleSelect(option.iata)}
                                        >
                                            <div className="flex flex-col">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-medium">{option.municipality}</span>
                                                    <span className="font-bold">{option.iata}</span>
                                                </div>
                                                <span className="text-xs text-muted-foreground">{option.name}</span>
                                            </div>
                                            <Check
                                                className={cn(
                                                    "w-4 h-4",
                                                    selectedValue === option.iata ? "opacity-100" : "opacity-0"
                                                )}
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
