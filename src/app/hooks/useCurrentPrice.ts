"use client";

import { useState } from "react";
import { api } from "~/trpc/react";

export interface CurrentPriceState {
  isLoading: boolean;
  price: number | null;
  currency: string | null;
  deepLink: string | null;
  error: string | null;
  fallbackInfo?: {
    noDirectFlights: boolean;
    minStopovers: number;
    cheapestWithStopovers: number;
    cheapestFlightLayovers: number;
  } | null;
  criteriaSpecificPrice?: {
    price: number;
    currency: string;
    deepLink: string;
    layovers: number;
  } | null;
  allFlights?: Array<{
    price: number;
    deepLink: string;
    layovers: number;
  }> | null;
  lastSearch?: {
    flyFrom: string;
    flyTo: string;
    dateFrom: string;
    dateTo: string;
    adults: number;
    children: number;
    currency: string;
    maxStopovers: number;
    originalUserMaxStopovers?: number;
  } | null;
  canRefresh: boolean;
}

export function useCurrentPrice() {
  const [state, setState] = useState<CurrentPriceState>({
    isLoading: false,
    price: null,
    currency: null,
    deepLink: null,
    error: null,
    fallbackInfo: null,
    criteriaSpecificPrice: null,
    allFlights: null,
    lastSearch: null,
    canRefresh: true, // Allow initial fetch
  });

  const getCheapestPrice = api.kiwi.getCheapestPrice.useMutation();

  const hasParametersChanged = (params: {
    flyFrom: string;
    flyTo: string;
    dateFrom: string;
    dateTo?: string;
    adults: number;
    children: number;
    currency: string;
    maxStopovers: number;
    originalUserMaxStopovers?: number;
  }) => {
    const lastSearch = state.lastSearch;

    if (!lastSearch) return true;

    return (
      lastSearch.flyFrom !== params.flyFrom ||
      lastSearch.flyTo !== params.flyTo ||
      lastSearch.dateFrom !== params.dateFrom ||
      lastSearch.dateTo !== (params.dateTo ?? "") ||
      lastSearch.adults !== params.adults ||
      lastSearch.children !== params.children ||
      lastSearch.currency !== params.currency ||
      lastSearch.maxStopovers !== params.maxStopovers
    );
  };

  const markParametersChanged = () => {
    setState(prev => ({ ...prev, canRefresh: true }));
  };

  const fetchCurrentPrice = async (params: {
    flyFrom: string;
    flyTo: string;
    dateFrom: string;
    dateTo?: string;
    adults: number;
    children: number;
    currency: string;
    maxStopovers: number;
    originalUserMaxStopovers?: number;
  }, onLayoversUpdate?: (minStopovers: number) => void, forceRefresh = false) => {
    // Skip API call if parameters haven't changed and not forcing refresh
    if (!forceRefresh && !hasParametersChanged(params)) {
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await getCheapestPrice.mutateAsync({
        flyFrom: params.flyFrom,
        flyTo: params.flyTo,
        dateFrom: params.dateFrom,
        dateTo: params.dateTo,
        adults: params.adults,
        children: params.children,
        currency: params.currency,
        flightType: params.dateTo ? "round" : "oneway",
        maxStopovers: params.maxStopovers,
        originalUserMaxStopovers: params.originalUserMaxStopovers,
      });

      if (result.success && result.price !== undefined) {
        const searchParams = {
          flyFrom: params.flyFrom,
          flyTo: params.flyTo,
          dateFrom: params.dateFrom,
          dateTo: params.dateTo ?? "",
          adults: params.adults,
          children: params.children,
          currency: params.currency,
          maxStopovers: params.maxStopovers,
          originalUserMaxStopovers: params.originalUserMaxStopovers,
        };

        setState({
          isLoading: false,
          price: result.price,
          currency: result.currency ?? params.currency,
          deepLink: result.deepLink ?? null,
          error: null,
          fallbackInfo: result.fallbackInfo ?? null,
          criteriaSpecificPrice: result.criteriaSpecificPrice ?? null,
          allFlights: result.allFlights ?? null,
          lastSearch: searchParams,
          canRefresh: false, // Disable refresh after successful fetch
        });

        // Note: Auto-update layovers has been removed - now handled by manual button in UI
      } else {
        const searchParams = {
          flyFrom: params.flyFrom,
          flyTo: params.flyTo,
          dateFrom: params.dateFrom,
          dateTo: params.dateTo ?? "",
          adults: params.adults,
          children: params.children,
          currency: params.currency,
          maxStopovers: params.maxStopovers,
          originalUserMaxStopovers: params.originalUserMaxStopovers,
        };

        setState({
          isLoading: false,
          price: null,
          currency: null,
          deepLink: null,
          error: result.error ?? "No flights found",
          fallbackInfo: null,
          criteriaSpecificPrice: null,
          allFlights: null,
          lastSearch: searchParams,
          canRefresh: false, // Disable refresh after error as well
        });
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        price: null,
        currency: null,
        deepLink: null,
        error: error instanceof Error ? error.message : "Failed to fetch price",
        fallbackInfo: null,
        criteriaSpecificPrice: null,
        allFlights: null,
        lastSearch: null,
      }));
    }
  };

  const clearPrice = () => {
    setState({
      isLoading: false,
      price: null,
      currency: null,
      deepLink: null,
      error: null,
      fallbackInfo: null,
      criteriaSpecificPrice: null,
      allFlights: null,
      lastSearch: null,
      canRefresh: true, // Allow fetch when cleared
    });
  };

  const updateCriteriaForLayovers = (newMaxStopovers: number) => {
    // Calculate the cheapest price for the new layover criteria using existing flight data
    if (state.allFlights && state.allFlights.length > 0) {
      // Filter flights that match the new layover criteria
      const matchingFlights = state.allFlights.filter(flight => flight.layovers <= newMaxStopovers);

      if (matchingFlights.length > 0) {
        // Find the cheapest flight that matches the criteria
        const cheapestForNewCriteria = matchingFlights.reduce((cheapest, flight) =>
          flight.price < cheapest.price ? flight : cheapest
        );

        // Get the absolute cheapest flight for comparison
        const absoluteCheapest = state.allFlights.reduce((cheapest, flight) =>
          flight.price < cheapest.price ? flight : cheapest
        );

        // Only show criteria-specific price if it's different from absolute cheapest
        const shouldShowCriteriaPrice =
          cheapestForNewCriteria.price !== absoluteCheapest.price ||
          cheapestForNewCriteria.layovers !== absoluteCheapest.layovers;

        setState(prev => ({
          ...prev,
          lastSearch: prev.lastSearch ? {
            ...prev.lastSearch,
            maxStopovers: newMaxStopovers,
            originalUserMaxStopovers: newMaxStopovers,
          } : prev.lastSearch,
          criteriaSpecificPrice: shouldShowCriteriaPrice ? {
            price: cheapestForNewCriteria.price,
            currency: prev.currency ?? "EUR",
            deepLink: cheapestForNewCriteria.deepLink,
            layovers: cheapestForNewCriteria.layovers,
          } : null,
          canRefresh: true, // Allow refresh since criteria changed
        }));
      }
    }
  };

  return {
    ...state,
    fetchCurrentPrice,
    clearPrice,
    markParametersChanged,
    updateCriteriaForLayovers,
  };
}