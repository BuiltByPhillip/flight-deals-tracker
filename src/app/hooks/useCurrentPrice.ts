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
}

export function useCurrentPrice() {
  const [state, setState] = useState<CurrentPriceState>({
    isLoading: false,
    price: null,
    currency: null,
    error: null,
    fallbackInfo: null,
  });

  const getCheapestPrice = api.kiwi.getCheapestPrice.useMutation();

  const fetchCurrentPrice = async (params: {
    flyFrom: string;
    flyTo: string;
    dateFrom: string;
    dateTo?: string;
    adults: number;
    children: number;
    currency: string;
    maxStopovers: number;
  }) => {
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
      });

      if (result.success && result.price !== undefined) {
        setState({
          isLoading: false,
          price: result.price,
          currency: result.currency ?? params.currency,
          error: null,
          fallbackInfo: result.fallbackInfo ?? null,
        });
      } else {
        setState({
          isLoading: false,
          price: null,
          currency: null,
          error: result.error ?? "No flights found",
          fallbackInfo: null,
        });
      }
    } catch (error) {
      setState({
        isLoading: false,
        price: null,
        currency: null,
        error: error instanceof Error ? error.message : "Failed to fetch price",
        fallbackInfo: null,
      });
    }
  };

  const clearPrice = () => {
    setState({
      isLoading: false,
      price: null,
      currency: null,
      error: null,
      fallbackInfo: null,
    });
  };

  return {
    ...state,
    fetchCurrentPrice,
    clearPrice,
  };
}