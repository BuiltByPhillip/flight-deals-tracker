import {
    DropdownMenu,
    DropdownMenuContent, DropdownMenuItem,
    DropdownMenuLabel, DropdownMenuSeparator,
    DropdownMenuTrigger
} from "~/app/components/ui/core/dropdown-menu";
import {useState} from "react";

interface CurrencyDropdownProps {
    value: string,
    onChange: (currency: string) => void
}

export function CurrencyDropdown({value, onChange,}: CurrencyDropdownProps) {
    const currencies = ["DKK", "EUR", "USD", "GBP"];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="border rounded-md dark:bg-input/30 cursor-pointer hover:bg-background w-full">{value}</DropdownMenuTrigger>
            <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)]">
                {currencies.map(currency => (
                    <DropdownMenuItem key={currency} className="justify-center" onSelect={() => (onChange(currency))}>{currency}</DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}