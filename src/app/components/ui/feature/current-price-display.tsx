"use client";

import { Loader2, TrendingDown, AlertCircle, Search, Lock } from "lucide-react";
import { Button } from "~/app/components/ui/core/button";
import { cn } from "~/lib/utils";
import type { CurrentPriceState } from "~/app/hooks/useCurrentPrice";

interface CurrentPriceDisplayProps {
  state: CurrentPriceState;
  onCheckPrice: () => void;
  onAdjustLayovers?: (minStopovers: number) => void;
  currentLayovers?: number;
  className?: string;
  disabled?: boolean;
  isSignedIn?: boolean;
}

export function CurrentPriceDisplay({ state, onCheckPrice, onAdjustLayovers, currentLayovers, className, disabled, isSignedIn }: CurrentPriceDisplayProps) {
  const { isLoading, price, currency, deepLink, error, canRefresh } = state;

  // Check if user has manually adjusted layovers (different from original)
  const hasManuallyAdjustedLayovers = state.lastSearch?.originalUserMaxStopovers !== undefined &&
    currentLayovers !== undefined &&
    currentLayovers !== state.lastSearch.originalUserMaxStopovers;

  // Show a message when user has filled out the form but hasn't fetched a price yet
  const hasRequiredFields = !disabled; // disabled is true when required fields are missing

  if (!isLoading && price === null && !error && hasRequiredFields) {
    // Show authentication required message for non-signed-in users
    if (!isSignedIn) {
      return (
        <div className={cn("w-full mb-3", className)}>
          <div className="px-4 py-3 rounded-2xl border border-muted bg-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center text-sm text-muted-foreground">
                <Lock className="w-4 h-4 mr-2" />
                <span>Sign in to check current prices</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                disabled={true}
                className="text-xs opacity-40 cursor-not-allowed"
              >
                Sign In Required
              </Button>
            </div>
          </div>
        </div>
      );
    }

    // Show price check option for signed-in users
    return (
      <div className={cn("w-full mb-3", className)}>
        <div className="px-4 py-3 rounded-2xl border border-muted bg-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-muted-foreground">
              <Search className="w-4 h-4 mr-2" />
              <span>Click to check current prices</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onCheckPrice}
              disabled={disabled}
              className="text-xs font-medium bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100 hover:border-blue-400 hover:text-blue-800 dark:bg-blue-950/30 dark:border-blue-700 dark:text-blue-400 dark:hover:bg-blue-900/40 dark:hover:border-blue-600 dark:hover:text-blue-300 disabled:opacity-40"
            >
              Check Price
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Hide completely when required fields are missing
  if (!isLoading && price === null && !error) {
    return null;
  }

  return (
    <div className={cn("w-full mb-3", className)}>
      <div className={cn(
        "px-4 py-3 rounded-2xl border transition-all duration-200 bg-card",
        isLoading && "border-muted",
        price && !error && "border-green-200 dark:border-green-800/30",
        error && "border-red-200 dark:border-red-800/30"
      )}>
        {isLoading && (
          <div className="flex items-center justify-center text-sm text-foreground">
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Checking current prices...
          </div>
        )}

        {price && !error && (
          <div className="flex items-center justify-between">
            <div className="flex flex-col text-sm">
              <div className="flex items-center">
                <TrendingDown className="w-4 h-4 mr-2 text-green-600 dark:text-green-400" />
                {deepLink ? (
                  <a
                    href={deepLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-green-700 dark:text-green-200 hover:text-green-800 dark:hover:text-green-100 cursor-pointer transition-colors"
                  >
                    Current cheapest: {price} {currency}
                  </a>
                ) : (
                  <span className="font-medium text-green-700 dark:text-green-200">
                    Current cheapest: {price} {currency}
                  </span>
                )}
              </div>
              {state.fallbackInfo && (
                <div className="ml-6 mt-1 flex items-center gap-2">
                  <span className={`text-xs ${
                    hasManuallyAdjustedLayovers
                      ? "text-muted-foreground" // Always muted when manually adjusted
                      : state.fallbackInfo.noDirectFlights
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-muted-foreground"
                  }`}>
                    {hasManuallyAdjustedLayovers ? (
                      // Show default text based on the price result's layovers when manually adjusted
                      state.fallbackInfo.minStopovers === 0 ? (
                        <>Direct flight</>
                      ) : (
                        <>{state.fallbackInfo.minStopovers} layover{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}</>
                      )
                    ) : state.fallbackInfo.noDirectFlights ? (
                      <>No direct flights • Min {state.fallbackInfo.minStopovers} stop{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}</>
                    ) : state.fallbackInfo.minStopovers === 0 ? (
                      <>Direct flight</>
                    ) : (
                      <>Min {state.fallbackInfo.minStopovers} stop{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}</>
                    )}
                  </span>
                  {!hasManuallyAdjustedLayovers && state.fallbackInfo.noDirectFlights && onAdjustLayovers && currentLayovers !== undefined && currentLayovers < state.fallbackInfo.minStopovers && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onAdjustLayovers(state.fallbackInfo!.minStopovers)}
                      className="h-6 px-3 py-1 text-xs bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100 hover:border-amber-400 hover:text-amber-800 dark:bg-amber-950/30 dark:border-amber-700 dark:text-amber-400 dark:hover:bg-amber-900/40 dark:hover:border-amber-600 dark:hover:text-amber-300 font-medium"
                    >
                      Use {state.fallbackInfo.minStopovers} stop{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}
                    </Button>
                  )}
                </div>
              )}
            </div>
{!isSignedIn ? (
              <Button
                variant="outline"
                size="sm"
                onClick={onCheckPrice}
                disabled={true}
                className="text-xs font-medium opacity-40 cursor-not-allowed"
                title="Sign in required"
              >
                Sign In Required
              </Button>
            ) : !canRefresh ? (
              <span className="text-xs font-medium text-muted-foreground">
                Up to date
              </span>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={onCheckPrice}
                disabled={disabled}
                className="text-xs font-medium bg-green-50 border-green-300 text-green-700 hover:bg-green-100 hover:border-green-400 hover:text-green-800 dark:bg-green-950/30 dark:border-green-700 dark:text-green-400 dark:hover:bg-green-900/40 dark:hover:border-green-600 dark:hover:text-green-300"
                title="Refresh price"
              >
                Refresh
              </Button>
            )}
          </div>
        )}

        {error && (
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm">
              <AlertCircle className="w-4 h-4 mr-2 text-red-500" />
              <span className="text-red-700 dark:text-red-200 text-xs">
                {error}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onCheckPrice}
              disabled={disabled}
              className="text-xs font-medium bg-red-50 border-red-300 text-red-700 hover:bg-red-100 hover:border-red-400 hover:text-red-800 dark:bg-red-950/30 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/40 dark:hover:border-red-600 dark:hover:text-red-300 disabled:opacity-40"
            >
              Retry
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}