"use client";

import { useState } from "react";
import { api } from "~/trpc/react";

export interface CurrentPriceState {
  isLoading: boolean;
  price: number | null;
  currency: string | null;
  error: string | null;
  fallbackInfo?: {
    noDirectFlights: boolean;
    minStopovers: number;
    cheapestWithStopovers: number;
  } | null;
  lastSearch?: {
    flyFrom: string;
    flyTo: string;
    dateFrom: string;
    dateTo: string;
    adults: number;
    children: number;
    currency: string;
    maxStopovers: number;
  } | null;
  canRefresh: boolean;
}

export function useCurrentPrice() {
  const [state, setState] = useState<CurrentPriceState>({
    isLoading: false,
    price: null,
    currency: null,
    error: null,
    fallbackInfo: null,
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
        };

        setState({
          isLoading: false,
          price: result.price,
          currency: result.currency ?? params.currency,
          error: null,
          fallbackInfo: result.fallbackInfo ?? null,
          lastSearch: searchParams,
          canRefresh: false, // Disable refresh after successful fetch
        });

        // Auto-update layovers if fallback found flights with more stops than user selected
        if (result.fallbackInfo?.noDirectFlights && result.fallbackInfo.minStopovers > params.maxStopovers) {
          onLayoversUpdate?.(result.fallbackInfo.minStopovers);
        }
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
        };

        setState({
          isLoading: false,
          price: null,
          currency: null,
          error: result.error ?? "No flights found",
          fallbackInfo: null,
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
        error: error instanceof Error ? error.message : "Failed to fetch price",
        fallbackInfo: null,
        lastSearch: null,
      }));
    }
  };

  const clearPrice = () => {
    setState({
      isLoading: false,
      price: null,
      currency: null,
      error: null,
      fallbackInfo: null,
      lastSearch: null,
      canRefresh: true, // Allow fetch when cleared
    });
  };

  return {
    ...state,
    fetchCurrentPrice,
    clearPrice,
    markParametersChanged,
  };
}