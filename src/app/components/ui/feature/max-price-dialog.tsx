import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
} from "~/app/components/ui/core/dialog";
import { Button } from "~/app/components/ui/core/button";
import { Input } from "~/app/components/ui/core/input";
import { useState } from "react";
import {DropdownMenu, DropdownMenuContent, DropdownMenuTrigger} from "~/app/components/ui/core/dropdown-menu";
import {CurrencyDropdown} from "~/app/components/ui/feature/currency-dropdown";
import {useSearchBarState} from "~/app/components/ui/feature/search-bar/state";

export function MaxPriceDialog({
                                   open,
                                   onOpenChange,
                                   onSubmit,
                                    s,
                               }: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (price: number, currency: string) => void;
    s: ReturnType<typeof useSearchBarState>
}) {

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Set your max budget</DialogTitle>
                    <DialogDescription>
                        What is the maximum total price you’re willing to pay for the flight?
                    </DialogDescription>
                </DialogHeader>

                <div className="flex justify-center">
                    <div className="grid grid-cols-4 gap-2 w-full">
                        <Input
                            type="number"
                            min={0}
                            value={s.price}
                            onChange={(e) => s.setPrice(e.target.value)}
                            placeholder="E.g. 1200"
                            className="col-span-3"
                        />
                        <CurrencyDropdown
                            value={s.currency}
                            onChange={s.setCurrency}
                        />
                    </div>
                </div>


                    <DialogFooter>
                        <DialogClose asChild>
                            <Button
                                onClick={() => onSubmit(parseFloat(s.price) || 0, s.currency)}
                                disabled={!s.price}
                                type="button"
                            >
                                Confirm
                            </Button>
                        </DialogClose>
                    </DialogFooter>
            </DialogContent>
        </Dialog>
);
}
