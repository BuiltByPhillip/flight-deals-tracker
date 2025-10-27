"use client"


import {Button} from "~/app/components/ui/core/button";
import {Combobox} from "~/app/components/ui/core/combobox";
import {useSearchBarState} from "~/app/components/ui/feature/search-bar/state";
import {HorizontalSeparator} from "~/app/components/ui/feature/seperator/horizontal-separator";
import {DatePicker} from "~/app/components/ui/core/date-picker";
import {AdditionsSelectionPopover} from "~/app/components/ui/feature/additions-selection-popover";
import {VerticalSeparator} from "~/app/components/ui/feature/seperator/vertical-separator";
import {Input} from "~/app/components/ui/feature/input";
import {CurrencyDropdown} from "~/app/components/ui/feature/currency-dropdown";
import {useState, useRef, useEffect} from "react";
import { cn } from "~/lib/utils";
import {type ButtonState} from "~/app/hooks/useRippleEffect";
import {AnimatedSearchButton} from "~/app/components/ui/feature/animated-search-button";
import { useUser } from "@clerk/nextjs";
import { useCurrentPrice } from "~/app/hooks/useCurrentPrice";
import { CurrentPriceDisplay } from "~/app/components/ui/feature/current-price-display";
import { toast } from "sonner";

type SectionName = "departure" | "arrival" | "startDate" | "endDate" | "additions";

interface SearchBarMobileProps {
    s: ReturnType<typeof useSearchBarState>
}

export function SearchBarMobile({s}: SearchBarMobileProps) {
    const { isSignedIn } = useUser();
    const [openDropdown, setOpenDropdown] = useState<SectionName | null>(null);
    const [isPriceFocused, setIsPriceFocused] = useState(false);
    const [searchState, setSearchState] = useState<ButtonState>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');
    const priceFieldRef = useRef<HTMLDivElement>(null);
    const currentPrice = useCurrentPrice();
    const [originalUserLayovers, setOriginalUserLayovers] = useState<number>(s.numLayovers);
    const [lastApiLayovers, setLastApiLayovers] = useState<number | null>(null);
    const [startDateOpen, setStartDateOpen] = useState(false);
    const [endDateOpen, setEndDateOpen] = useState(false);

    // Clear error message when state changes to non-error
    useEffect(() => {
        if (searchState !== 'error') {
            setErrorMessage('');
        }
    }, [searchState]);

    // Track when user manually changes layovers (not auto-adjustment)
    useEffect(() => {
        if (!currentPrice.price) {
            // No price yet, so this is a user change
            setOriginalUserLayovers(s.numLayovers);
        }
    }, [s.numLayovers, currentPrice.price]);

    // Clear price when required fields are missing, but don't auto-fetch
    useEffect(() => {
        const isReturnTrip = s.tripType === "return";
        const requiredFieldsMissing = !s.departureAirport || !s.arrivalAirport || !s.startDate || (isReturnTrip && !s.endDate);
        if (requiredFieldsMissing) {
            currentPrice.clearPrice();
        }
    }, [s.departureAirport, s.arrivalAirport, s.startDate, s.endDate, s.tripType]);

    // Mark parameters as changed when user modifies them
    useEffect(() => {
        if (currentPrice.price || currentPrice.error) {
            currentPrice.markParametersChanged();
        }
    }, [s.departureAirport, s.arrivalAirport, s.startDate, s.endDate, s.numAdults, s.numChildren, s.currency]);

    // Handle layover changes - only mark as changed if user-initiated (not auto-adjusted)
    useEffect(() => {
        if (currentPrice.price || currentPrice.error) {
            // Check if this is a user-initiated change
            const isSystemChange = lastApiLayovers !== null && s.numLayovers === lastApiLayovers;

            if (!isSystemChange) {
                // This is a user-initiated layover change (not from adjustment button)
                // Update the criteria-specific price immediately using existing flight data
                currentPrice.updateCriteriaForLayovers(s.numLayovers);
                // Update original user layovers to current value to track manual adjustment
                setOriginalUserLayovers(s.numLayovers);
                // NOTE: We don't call markParametersChanged() for layover changes since
                // we use existing flight data and want to keep showing "Up to date"
            }

            // Reset the expected value after checking
            if (isSystemChange) {
                setLastApiLayovers(null);
            }
        }
    }, [s.numLayovers]);

    const handleCheckCurrentPrice = () => {
        // Only allow API calls for signed-in users
        if (!isSignedIn) {
            return;
        }

        const isReturnTrip = s.tripType === "return";
        const hasRequiredFields = s.departureAirport && s.arrivalAirport && s.startDate && (!isReturnTrip || s.endDate);

        if (hasRequiredFields && s.startDate) {
            const currentParams = {
                flyFrom: s.departureAirport!,
                flyTo: s.arrivalAirport!,
                dateFrom: s.startDate.toISOString(),
                dateTo: s.endDate?.toISOString() ?? s.startDate.toISOString(), // Use start date as fallback for one-way
                adults: s.numAdults,
                children: s.numChildren,
                currency: s.currency,
                maxStopovers: s.numLayovers,
                originalUserMaxStopovers: originalUserLayovers,
            };

            // Force refresh - this will bypass the parameter check
            currentPrice.fetchCurrentPrice(currentParams, undefined, true); // Force refresh = true, no auto-adjustment callback
        }
    };

    const handleAdjustLayovers = (minStopovers: number) => {
        // Set the expected layover value before updating (so we know it's a system change)
        setLastApiLayovers(minStopovers);

        // Update layovers when user clicks the button
        s.setNumLayovers(minStopovers);

        // Update the original user layovers to the new value to hide fallback info
        setOriginalUserLayovers(minStopovers);

        // Update the price criteria to reflect the new layovers without API call
        currentPrice.updateCriteriaForLayovers(minStopovers);

        // Show toast notification about the adjustment
        const stopText = minStopovers === 1 ? "1 stop" : `${minStopovers} stops`;
        toast.info(`Layovers adjusted to ${stopText} (minimum available)`);
    };

    // Handle outside clicks to reset price field focus
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (priceFieldRef.current && !priceFieldRef.current.contains(event.target as Node)) {
                setIsPriceFocused(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="w-full mx-auto px-4 min-w-sm max-w-md md:min-w-md md:max-w-lg lg:min-w-lg lg:max-w-xl xl:min-w-xl xl:max-w-2xl">
            <div className="flex flex-col justify-between bg-card py-1 rounded-3xl min-h-[400px] md:min-h-[450px] [--sb-field-h:64px] lg:[--sb-field-h:68px] xl:[--sb-field-h:72px]">
                {/* Top section*/}
                <div className="w-full h-full mt-2">

                    {/* Departure input */}
                    <div className="mx-3 h-[var(--sb-field-h)]">
                        <Combobox
                            searchInputText={"Select Airport"}
                            heading={"Departure"}
                            selectedValue={s.departureAirport}
                            setSelectedValue={s.setDepartureAirport}
                            onOpenChange={(open) => setOpenDropdown(open ? "departure" : null)}
                            isOpen={openDropdown === "departure"}
                            isDeparture={true}
                        />
                    </div>

                    <HorizontalSeparator/>

                    {/* Arrival input */}
                    <div className="mx-3 h-[var(--sb-field-h)]">
                        <Combobox
                            searchInputText={"Select Airport"}
                            heading={"Arrival"}
                            selectedValue={s.arrivalAirport}
                            setSelectedValue={s.setArrivalAirport}
                            onOpenChange={(open) => setOpenDropdown(open ? "arrival" : null)}
                            isOpen={openDropdown === "arrival"}
                            isDeparture={false}
                        />
                    </div>

                    <HorizontalSeparator/>

                    {/* Travel dates row */}
                    <div className="grid grid-cols-[1fr_auto_1fr] mx-3">
                        {/* Start Date input */}
                        <div className="grid col-span-1 h-[var(--sb-field-h)]">
                            <DatePicker
                                heading={"Start"}
                                selectedDate={s.startDate}
                                onDateChange={(date) => {
                                    s.handleStartDateChange(date);
                                    // Auto-jump to return date after selecting start date
                                    if (date) {
                                        setStartDateOpen(false);
                                        setEndDateOpen(true);
                                    }
                                }}
                                isOpen={startDateOpen}
                                onOpenChange={setStartDateOpen}
                                monthRender={s.startDate}
                            />
                        </div>

                        <VerticalSeparator className="my-2"/>

                        {/* Return Date input */}
                        <div className="grid col-span-1 h-[var(--sb-field-h)]">
                            <DatePicker
                                heading={"Return"}
                                selectedDate={s.endDate}
                                onDateChange={(date) => {
                                    s.handleEndDateChange(date);
                                    // Close the return date dropdown when a date is selected
                                    if (date) {
                                        setEndDateOpen(false);
                                    }
                                }}
                                isOpen={endDateOpen}
                                onOpenChange={setEndDateOpen}
                                startDate={s.startDate} // Pass start date for visual muting
                                monthRender={s.endDate ?? s.startDate}
                                disabled={s.tripType === "one-way"}
                            />
                        </div>
                    </div>

                    <HorizontalSeparator/>

                    {/* Additions and price row */}
                    <div className="grid grid-cols-[1fr_auto_1fr] mx-3">
                        <div className="col-span-1 h-[var(--sb-field-h)]">
                            <AdditionsSelectionPopover
                                selectedAdults={s.numAdults}
                                setSelectedAdults={s.setNumAdults}
                                selectedChildren={s.numChildren}
                                setSelectedChildren={s.setNumChildren}
                                selectedLayovers={s.numLayovers}
                                setSelectedLayovers={s.setNumLayovers}
                                selectedTicketClass={s.ticketClass}
                                setSelectedTicketClass={s.setTicketClass}
                            />
                        </div>

                        <VerticalSeparator className="my-2"/>

                        {/* Price input row – right column */}
                        <div className="col-span-1 h-[var(--sb-field-h)] flex items-stretch">
                            <div
                                ref={priceFieldRef}
                                className={cn(
                                    "relative w-full h-full rounded-2xl overflow-hidden cursor-text",
                                    "bg-transparent hover:bg-[var(--muted-searchbar)]",
                                    isPriceFocused && "bg-[var(--muted-searchbar)]"
                                )}
                            >
                                <>
                                    <Input
                                        type="number"
                                        min={0}
                                        value={s.price}
                                        onChange={(e) => s.setPrice(e.target.value)}
                                        onFocus={() => setIsPriceFocused(true)}
                                        placeholder="Price per person"
                                        className="w-full h-full pr-16 border-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none hidden sm:block"
                                    />
                                    <Input
                                        type="number"
                                        min={0}
                                        value={s.price}
                                        onChange={(e) => s.setPrice(e.target.value)}
                                        onFocus={() => setIsPriceFocused(true)}
                                        placeholder="Per person"
                                        className="w-full h-full pr-16 border-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none block sm:hidden"
                                    />
                                </>
                                <div className="absolute inset-y-0 right-6 flex items-center">
                                    <CurrencyDropdown
                                        value={s.currency}
                                        onChange={s.setCurrency}
                                        triggerClassName="border-none rounded-md bg-transparent cursor-pointer w-full text-muted-foreground"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="flex flex-col justify-center w-full pb-4 px-4 my-2">
                    <CurrentPriceDisplay
                        state={currentPrice}
                        onCheckPrice={handleCheckCurrentPrice}
                        onAdjustLayovers={handleAdjustLayovers}
                        currentLayovers={s.numLayovers}
                        disabled={!s.departureAirport || !s.arrivalAirport || !s.startDate || (s.tripType === "return" && !s.endDate)}
                        isSignedIn={isSignedIn}
                    />
                    <AnimatedSearchButton
                        showLabel={true}
                        state={searchState}
                        onStateChange={(state, errorMsg) => {
                            setSearchState(state);
                            if (errorMsg) {
                                setErrorMessage(errorMsg);
                            }
                        }}
                        errorMessage={errorMessage}
                        className="w-full bg-brand py-5"
                        onClick={async () => {
                            try {
                                // Clear previous error message
                                setErrorMessage('');

                                const priceNum = parseFloat(s.price) || 0;

                                // INSTANT validation - no loading animation if these fail
                                if (!isSignedIn) {
                                    throw new Error("You have to be logged in to create a flight tracker!");
                                }

                                if (!s.departureAirport) {
                                    throw new Error("Please select a departure airport");
                                }
                                if (!s.arrivalAirport) {
                                    throw new Error("Please select an arrival airport");
                                }
                                if (!s.startDate) {
                                    throw new Error("Please select a start date");
                                }
                                if (s.tripType === "return" && !s.endDate) {
                                    throw new Error("Please select an end date");
                                }
                                if (!priceNum || priceNum <= 0) {
                                    throw new Error("Please enter a valid price");
                                }

                                // Use the new async function that handles everything!
                                await s.handleFlightTrackerSubmitAsync(priceNum, s.currency);

                                // If we get here, it succeeded
                                setOpenDropdown(null);
                            } catch (error) {
                                // Capture the error message for display
                                const message = error instanceof Error ? error.message : 'An unknown error occurred';
                                setErrorMessage(message);
                                throw error; // Re-throw so the button shows error state
                            }
                        }}
                    />
                </div>
            </div>
        </div>
    );
}