import {
    DropdownMenu,
    DropdownMenuContent, DropdownMenuItem,
    DropdownMenuLabel, DropdownMenuSeparator,
    DropdownMenuTrigger
} from "~/app/components/ui/core/dropdown-menu";
import {useState} from "react";

interface CurrencyDropdownProps {
    value: string,
    onChange: (currency: string) => void,
    triggerClassName?: string
}

export function CurrencyDropdown({value, onChange, triggerClassName}: CurrencyDropdownProps) {
    const currencies = ["DKK", "EUR", "USD", "GBP"];

    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger className={triggerClassName || "border-none rounded-md bg-card cursor-pointer w-full text-muted-foreground"}>{value}</DropdownMenuTrigger>
            <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)] bg-card border-border/20 shadow-lg rounded-xl p-2 min-w-[120px]">
                {currencies.map(currency => (
                    <DropdownMenuItem
                        key={currency}
                        className="justify-center rounded-lg px-3 py-2.5 text-foreground font-medium hover:bg-accent/50 focus:bg-accent/50 cursor-pointer transition-colors data-[highlighted]:bg-accent/50"
                        onSelect={() => (onChange(currency))}
                    >
                        {currency}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}