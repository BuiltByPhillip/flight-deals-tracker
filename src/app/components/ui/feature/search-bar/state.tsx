"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { z } from "zod";
import { useUser } from "@clerk/nextjs";
import { toast } from "sonner";
import { api } from "~/trpc/react";
import { tripTypeNameToId } from "~/server/mappers/tripTypes";
import type { TripTypeName } from "~/server/types/tripTypes";
import { useActiveSection } from "~/app/hooks/useActiveSection";
import { useUserCurrency } from "~/app/hooks/useUserCurrency";

export const flightTrackerSchema = z.object({
    flyFrom: z.string().min(1),
    flyTo: z.string().min(1),
    startDate: z.string().datetime(),
    endDate: z.string().datetime().optional(),
    price: z.number(),
    adults: z.number().min(1),
    children: z.number().min(0),
    layovers: z.number().min(0),
    currency: z.string().min(3).max(3),
    tripTypeId: z.number(),
    ticketClassCode: z.string(),
});

export function useSearchBarState() {
    const { isSignedIn } = useUser();
    const utils = api.useUtils();
    const createFlightTracker = api.flightTrackers.create.useMutation();
    const { currency: detectedCurrency, isLoading: currencyLoading } = useUserCurrency();

    const [departureAirport, setDepartureAirport] = useState<string | null>(null);
    const [arrivalAirport, setArrivalAirport] = useState<string | null>(null);
    const [tripType, setTripType] = useState<TripTypeName>("return");
    const [company, setCompany] = useState("any");
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [numAdults, setNumAdults] = useState(1);
    const [numChildren, setNumChildren] = useState(0);
    const [numLayovers, setNumLayovers] = useState(0);
    const [ticketClass, setTicketClass] = useState("M");
    const [price, setPrice] = useState("");
    const [currency, setCurrency] = useState("USD"); // Default to USD initially
    const [hasUserModifiedCurrency, setHasUserModifiedCurrency] = useState(false);

    const searchBarRef = useRef<HTMLDivElement>(null);
    const { activeSection, toggleSection, clearSection } = useActiveSection();

    // Update currency when location-based currency is detected
    useEffect(() => {
        if (!currencyLoading && detectedCurrency && !hasUserModifiedCurrency) {
            // Only update if user hasn't manually changed currency and detection is complete
            setCurrency(detectedCurrency);
        }
    }, [detectedCurrency, currencyLoading, hasUserModifiedCurrency]);

    // Create a wrapper for setCurrency that tracks user modifications
    const handleSetCurrency = useCallback((newCurrency: string) => {
        setCurrency(newCurrency);
        setHasUserModifiedCurrency(true);
    }, []);

    function handleStartDateChange (date: Date | null) {
        if (endDate && date && endDate < date) setEndDate(null);
        setStartDate(date);
    };

    function handleEndDateChange(date: Date | null) {
        if (date && startDate && date < startDate) {
            setStartDate(null);
            setEndDate(date);
            return;
        }
        if (!date) return setEndDate(null);
        setEndDate(date);
    };

    function handleTripTypeChange(newTripType: TripTypeName) {
        setTripType(newTripType);
        // Clear end date when switching to one-way
        if (newTripType === "one-way") {
            setEndDate(null);
        }
    };

    const resetSearchState = useCallback(() => {
        setDepartureAirport(null);
        setArrivalAirport(null);
        setStartDate(null);
        setEndDate(null);
        setNumAdults(1);
        setNumChildren(0);
        setNumLayovers(0);
        setTicketClass("M");
        setPrice("");
        setCurrency(detectedCurrency || "USD"); // Use detected currency or fallback to USD
        setHasUserModifiedCurrency(false); // Reset the modification flag
        clearSection();
    }, [clearSection, detectedCurrency]);

    const handleFlightTrackerSubmit = (price: number, currency: string, onSuccess?: () => void) => {
        if (!isSignedIn) {
            toast.error("You have to be logged in to submit a flight tracker!");
            return;
        }

        const payload = {
            flyFrom: departureAirport,
            flyTo: arrivalAirport,
            startDate: startDate?.toISOString(),
            endDate: endDate?.toISOString(),
            price,
            adults: numAdults,
            children: numChildren,
            layovers: numLayovers,
            currency,
            tripTypeId: tripTypeNameToId[tripType],
            ticketClassCode: ticketClass,
        };

        const result = flightTrackerSchema.safeParse(payload);
        if (!result.success) {
            const errors = result.error.flatten().fieldErrors;
            const firstKey = Object.keys(errors)[0] as keyof typeof errors | undefined;
            const firstMessage = firstKey ? errors[firstKey]?.[0] : undefined;
            toast.error(firstMessage ?? "Missing or invalid input. Please review your selections.");
            return;
        }

        createFlightTracker.mutate(result.data, {
            onSuccess: () => {
                resetSearchState();
                toast("Flight tracker was successfully saved!");
                // Invalidate and refetch the cards query to show new card
                utils.flightTrackers.getCards.invalidate();
                onSuccess?.();
            },
            onError: (error) => {
                toast.error(`Failed to save flight tracker: ${error.message}`);
            },
        });
    };

    // Promise-based version for the animated button
    const handleFlightTrackerSubmitAsync = async (price: number, currency: string): Promise<void> => {
        if (!isSignedIn) {
            throw new Error("You have to be logged in to submit a flight tracker!");
        }

        const payload = {
            flyFrom: departureAirport,
            flyTo: arrivalAirport,
            startDate: startDate?.toISOString(),
            endDate: endDate?.toISOString(),
            price,
            adults: numAdults,
            children: numChildren,
            layovers: numLayovers,
            currency,
            tripTypeId: tripTypeNameToId[tripType],
            ticketClassCode: ticketClass,
        };

        const result = flightTrackerSchema.safeParse(payload);
        if (!result.success) {
            const errors = result.error.flatten().fieldErrors;
            const firstKey = Object.keys(errors)[0] as keyof typeof errors | undefined;
            const firstMessage = firstKey ? errors[firstKey]?.[0] : undefined;
            throw new Error(firstMessage ?? "Missing or invalid input. Please review your selections.");
        }

        // Use mutateAsync for promise-based handling
        await createFlightTracker.mutateAsync(result.data);

        // Handle success actions
        resetSearchState();
        toast("Flight tracker was successfully saved!");
        // Invalidate and refetch the cards query to show new card
        utils.flightTrackers.getCards.invalidate();
    };

    return {
        // state
        departureAirport, setDepartureAirport,
        arrivalAirport, setArrivalAirport,
        tripType, setTripType: handleTripTypeChange,
        company, setCompany,
        startDate, setStartDate,
        endDate, setEndDate,
        numAdults, setNumAdults,
        numChildren, setNumChildren,
        numLayovers, setNumLayovers,
        ticketClass, setTicketClass,
        price, setPrice,
        currency, setCurrency: handleSetCurrency,

        // refs & flow
        searchBarRef,
        activeSection, toggleSection, clearSection,

        // actions
        handleStartDateChange,
        handleEndDateChange,
        resetSearchState,
        handleFlightTrackerSubmit,
        handleFlightTrackerSubmitAsync,

        // mutation state
        createFlightTracker,
    };
}
