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
import { useUser, useSignIn } from "@clerk/nextjs";
import {useEffect} from "react";




export default function AlertsPage() {
    const { isLoaded, isSignedIn } = useUser();

    const { data: trackers, isLoading } = api.flightTrackers.getAll.useQuery(undefined, {
        enabled: isSignedIn, // prevent query from running until signed in
    });

    const currencyFormatter = new Intl.NumberFormat("en-DK", {
        style: "decimal", // ← NOT "currency", so you control placement
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    if (!isSignedIn) {
        return (
            <span className="flex items-center justify-center mx-auto min-h-screen">You have to be logged in to view your flight alerts</span>
        )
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
                        <TableHead className="w-[100px] text-center">Passengers</TableHead>
                        <TableHead className="w-[100px] text-center">Layovers</TableHead>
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
                            <TableCell className="text-center">{tracker.adults + tracker.children}</TableCell>
                            <TableCell className="text-center">{tracker.layover}</TableCell>
                            <TableCell>{currencyFormatter.format(tracker.price)} {tracker.currency}</TableCell>
                        </TableRow>
                    ))}

                </TableBody>
            </Table>
        </div>

    );
}
















