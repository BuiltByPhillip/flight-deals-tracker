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

export function MaxPriceDialog({
                                   open,
                                   onOpenChange,
                                   onSubmit,
                               }: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (price: number) => void;
}) {
    const [price, setPrice] = useState("");

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Set your max budget</DialogTitle>
                    <DialogDescription>
                        What is the maximum (per person) price you’re willing to pay for the flight?
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <Input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="E.g. 1200"
                    />
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button
                            onClick={() => onSubmit(Number(price))}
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
