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

export function MaxPriceDialog({
                                   open,
                                   onOpenChange,
                                   onSubmit,
                               }: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (price: number, currency: string) => void;
}) {
    const [price, setPrice] = useState("");
    const [currency, setCurrency] = useState("DKK")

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
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="E.g. 1200"
                            className="col-span-3"
                        />
                        <CurrencyDropdown
                            value={currency}
                            onChange={setCurrency}
                        />
                    </div>
                </div>


                    <DialogFooter>
                        <DialogClose asChild>
                            <Button
                                onClick={() => onSubmit(Number(price), currency)}
                                disabled={!price}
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
