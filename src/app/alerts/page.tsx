"use client";

import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "~/app/components/ui/core/table"
import {api} from "~/trpc/react";

export default function AlertsPage() {
    const { data: trackers, isLoading } = api.flightTrackers.getAll.useQuery();

    const currencyFormatter = new Intl.NumberFormat("en-DK", {
        style: "decimal", // ← NOT "currency", so you control placement
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });


    if (isLoading) {
        return <div className="text-center mt-10">Loading...</div>
    }

    return (
        <div className="flex items-center justify-center min-h-screen mx-auto w-1/2">
            <Table>
                <TableCaption>Your active flight alerts</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">Departure Airport</TableHead>
                        <TableHead className="w-[100px]">Arrival Airport</TableHead>
                        <TableHead className="w-[100px]">Start date</TableHead>
                        <TableHead className="w-[100px]">End date</TableHead>
                        <TableHead className="w-[100px]">Total passengers</TableHead>
                        <TableHead className="w-[100px]">Max amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {trackers?.map((tracker) => (
                        <TableRow key={tracker.id}>
                            <TableCell>{tracker.flyFrom}</TableCell>
                            <TableCell>{tracker.flyTo}</TableCell>
                            <TableCell>{new Date(tracker.startDate).toLocaleDateString()}</TableCell>
                            <TableCell>{new Date(tracker.endDate).toLocaleDateString()}</TableCell>
                            <TableCell>{tracker.adults + tracker.children}</TableCell>
                            <TableCell>{currencyFormatter.format(tracker.price)} {tracker.currency}</TableCell>
                        </TableRow>
                    ))}

                </TableBody>
            </Table>
        </div>

    );
}
















