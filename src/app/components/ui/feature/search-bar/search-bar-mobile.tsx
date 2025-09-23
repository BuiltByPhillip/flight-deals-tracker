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

    // Clear error message when state changes to non-error
    useEffect(() => {
        if (searchState !== 'error') {
            setErrorMessage('');
        }
    }, [searchState]);

    // Auto-fetch price when required fields are filled
    useEffect(() => {
        if (s.departureAirport && s.arrivalAirport && s.startDate && s.endDate) {
            // Only fetch if we don't already have a price or if the core route has changed
            if (!currentPrice.price ||
                currentPrice.lastSearch?.flyFrom !== s.departureAirport ||
                currentPrice.lastSearch?.flyTo !== s.arrivalAirport ||
                currentPrice.lastSearch?.dateFrom !== s.startDate.toISOString() ||
                currentPrice.lastSearch?.dateTo !== s.endDate.toISOString()) {

                currentPrice.fetchCurrentPrice({
                    flyFrom: s.departureAirport,
                    flyTo: s.arrivalAirport,
                    dateFrom: s.startDate.toISOString(),
                    dateTo: s.endDate.toISOString(),
                    adults: s.numAdults,
                    children: s.numChildren,
                    currency: s.currency,
                    maxStopovers: s.numLayovers,
                }, (minStopovers) => {
                    // Auto-update layovers when API finds flights requiring more stops
                    const previousLayovers = s.numLayovers;
                    s.setNumLayovers(minStopovers);

                    // Show toast notification about the adjustment
                    const stopText = minStopovers === 1 ? "1 stop" : `${minStopovers} stops`;
                    toast.info(`Layovers adjusted to ${stopText} (minimum available)`);
                });
            }
        } else {
            // Clear price only when required fields are missing
            currentPrice.clearPrice();
        }
    }, [s.departureAirport, s.arrivalAirport, s.startDate, s.endDate]);

    const handleCheckCurrentPrice = () => {
        // Only fetch if something has actually changed since last search
        if (s.departureAirport && s.arrivalAirport && s.startDate && s.endDate) {
            const currentParams = {
                flyFrom: s.departureAirport,
                flyTo: s.arrivalAirport,
                dateFrom: s.startDate.toISOString(),
                dateTo: s.endDate.toISOString(),
                adults: s.numAdults,
                children: s.numChildren,
                currency: s.currency,
                maxStopovers: s.numLayovers,
            };

            const lastSearch = currentPrice.lastSearch;

            // Check if any parameter has changed since last search
            const hasChanged = !lastSearch ||
                lastSearch.flyFrom !== currentParams.flyFrom ||
                lastSearch.flyTo !== currentParams.flyTo ||
                lastSearch.dateFrom !== currentParams.dateFrom ||
                lastSearch.dateTo !== currentParams.dateTo ||
                lastSearch.adults !== currentParams.adults ||
                lastSearch.children !== currentParams.children ||
                lastSearch.currency !== currentParams.currency ||
                lastSearch.maxStopovers !== currentParams.maxStopovers;

            if (hasChanged) {
                currentPrice.fetchCurrentPrice(currentParams, (minStopovers) => {
                    // Auto-update layovers when user clicks refresh and API finds flights requiring more stops
                    s.setNumLayovers(minStopovers);

                    // Show toast notification about the adjustment
                    const stopText = minStopovers === 1 ? "1 stop" : `${minStopovers} stops`;
                    toast.info(`Layovers adjusted to ${stopText} (minimum available)`);
                });
            }
            // If nothing changed, do nothing (no API call)
        }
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
                                onDateChange={s.handleStartDateChange}
                                monthRender={s.startDate}
                            />
                        </div>

                        <VerticalSeparator className="my-2"/>

                        {/* Return Date input */}
                        <div className="grid col-span-1 h-[var(--sb-field-h)]">
                            <DatePicker
                                heading={"Return"}
                                selectedDate={s.endDate}
                                onDateChange={s.handleEndDateChange}
                                monthRender={s.endDate}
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
                        disabled={!s.departureAirport || !s.arrivalAirport || !s.startDate || !s.endDate}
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
                                    throw new Error("You have to be logged in to submit a flight tracker!");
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
                                if (!s.endDate) {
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