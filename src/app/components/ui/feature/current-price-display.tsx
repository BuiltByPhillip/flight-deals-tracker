"use client";

import { Loader2, TrendingDown, AlertCircle, Lock } from "lucide-react";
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
  const { isLoading, price, currency, deepLink, error, canRefresh, criteriaSpecificPrice } = state;

  // Component for refresh button/status - positioned absolutely
  const RefreshControl = () => (
    <div className="absolute top-3 right-4">
      {!isSignedIn ? (
        <Button
          variant="outline"
          size="sm"
          onClick={onCheckPrice}
          disabled={true}
          className="h-6 px-2.5 py-1 sm:h-8 sm:px-3 sm:py-2 text-xs font-medium opacity-40 cursor-not-allowed"
          title="Sign in required"
        >
          Sign In Required
        </Button>
      ) : !canRefresh && !error ? (
        <span className="text-xs font-medium text-muted-foreground">
          Up to date
        </span>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={onCheckPrice}
          disabled={disabled}
          className={cn(
            "h-6 px-2.5 py-1 sm:h-8 sm:px-3 sm:py-2 text-xs font-medium",
            error
              ? "bg-brand/10 border-brand text-brand hover:bg-brand/20 hover:border-brand hover:text-brand dark:bg-brand/10 dark:border-brand dark:text-brand dark:hover:bg-brand/20 dark:hover:border-brand dark:hover:text-brand disabled:opacity-40"
              : "bg-brand/10 border-brand text-brand hover:bg-brand/20 hover:border-brand hover:text-brand bg-brand/10 border-brand text-brand hover:bg-brand/20 hover:border-brand hover:text-brand"
          )}
          title={error ? "Retry" : "Refresh price"}
        >
          {error ? "Retry" : "Refresh"}
        </Button>
      )}
    </div>
  );

  // Helper function to format layover text
  const formatLayoverText = (layovers: number) => {
    return layovers === 0 ? 'direct' : `${layovers} layover${layovers !== 1 ? 's' : ''}`;
  };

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
              <span>See current prices</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onCheckPrice}
              disabled={disabled}
              className="text-xs font-medium bg-brand/10 border-brand text-brand hover:bg-brand/20 hover:border-brand hover:text-brand dark:bg-brand/10 dark:border-brand dark:text-brand dark:hover:bg-brand/20 dark:hover:border-brand dark:hover:text-brand disabled:opacity-40"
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
        "px-4 py-3 rounded-2xl border border-muted transition-all duration-200 bg-card relative"
      )}>
        {isLoading && (
          <div className="flex items-center justify-center text-sm text-foreground">
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Checking current prices...
          </div>
        )}

        {price && !error && (
          <div className="space-y-3 pr-20">
            {/* Absolute cheapest price (always shown) */}
            <div className="flex items-start">
              <div className="flex flex-col text-xs sm:text-sm">
                <div className="flex items-center flex-wrap">
                  <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-green-600 dark:text-green-400 flex-shrink-0" />
                  {deepLink ? (
                    <a
                      href={deepLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-green-700 dark:text-green-200 hover:text-green-800 dark:hover:text-green-100 cursor-pointer transition-colors"
                    >
                      <span className="hidden sm:inline">Current cheapest: </span><span className="sm:hidden">Cheapest: </span>{price} {currency}
                      {state.fallbackInfo && (
                        <span className="ml-2 text-xs text-muted-foreground font-normal">
                          ({formatLayoverText(state.fallbackInfo.cheapestFlightLayovers)})
                        </span>
                      )}
                    </a>
                  ) : (
                    <span className="font-medium text-green-700 dark:text-green-200">
                      <span className="hidden sm:inline">Current cheapest: </span><span className="sm:hidden">Cheapest: </span>{price} {currency}
                      {state.fallbackInfo && (
                        <span className="ml-2 text-xs text-muted-foreground font-normal">
                          ({formatLayoverText(state.fallbackInfo.cheapestFlightLayovers)})
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Criteria-specific price (only shown when different) */}
            {criteriaSpecificPrice && (
              <div className="flex items-center justify-between">
                <div className="flex flex-col text-xs sm:text-sm">
                  <div className="flex items-center flex-wrap">
                    <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <a
                      href={criteriaSpecificPrice.deepLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-700 dark:text-blue-200 hover:text-blue-800 dark:hover:text-blue-100 cursor-pointer transition-colors"
                    >
                      <span className="hidden sm:inline">Current cheapest for your criteria: </span><span className="sm:hidden">For your criteria: </span>{criteriaSpecificPrice.price} {criteriaSpecificPrice.currency}
                      <span className="ml-2 text-xs text-muted-foreground font-normal">
                        ({formatLayoverText(criteriaSpecificPrice.layovers)})
                      </span>
                    </a>
                  </div>
                  <div className="ml-6 mt-1 flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      Matches your {formatLayoverText(currentLayovers ?? 0)} preference
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Default fallback info and buttons (shown when no criteria-specific price OR when user needs more layovers) */}
            {state.fallbackInfo && (!criteriaSpecificPrice || (state.fallbackInfo.noDirectFlights && currentLayovers !== undefined && currentLayovers < state.fallbackInfo.minStopovers)) && (
              <div className="ml-6 flex items-center gap-2 flex-wrap">
                <span className={`text-xs whitespace-nowrap ${
                  // Show orange warning when user needs more layovers
                  state.fallbackInfo.noDirectFlights && currentLayovers !== undefined && currentLayovers < state.fallbackInfo.minStopovers
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-muted-foreground"
                }`}>
                  {/* Show warning text when user needs more layovers */}
                  {state.fallbackInfo.noDirectFlights && currentLayovers !== undefined && currentLayovers < state.fallbackInfo.minStopovers ? (
                    currentLayovers === 0 ? (
                      <>
                        <span className="sm:hidden">No direct flights</span>
                        <span className="hidden sm:inline">No direct flights • Minimum {state.fallbackInfo.minStopovers} layover{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}</span>
                      </>
                    ) : (
                      <>
                        <span className="sm:hidden">No flights with {currentLayovers} layover{currentLayovers !== 1 ? 's' : ''}</span>
                        <span className="hidden sm:inline">No flights with {currentLayovers} layover{currentLayovers !== 1 ? 's' : ''} • Minimum {state.fallbackInfo.minStopovers} layover{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}</span>
                      </>
                    )
                  ) : !criteriaSpecificPrice ? (
                    // Only show route info when criteria-specific price is not shown
                    state.fallbackInfo.minStopovers === 0 ? (
                      <>Route is direct</>
                    ) : (
                      <>Route requires {state.fallbackInfo.minStopovers} layover{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}</>
                    )
                  ) : null}
                </span>
                {state.fallbackInfo.noDirectFlights && onAdjustLayovers && currentLayovers !== undefined && currentLayovers < state.fallbackInfo.minStopovers && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onAdjustLayovers(state.fallbackInfo!.minStopovers)}
                    className="h-5 px-2 py-0.5 sm:h-6 sm:px-3 sm:py-1 text-xs bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100 hover:border-amber-400 hover:text-amber-800 dark:bg-amber-950/30 dark:border-amber-700 dark:text-amber-400 dark:hover:bg-amber-900/40 dark:hover:border-amber-600 dark:hover:text-amber-300 font-medium"
                  >
                    Use {state.fallbackInfo.minStopovers} layover{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}
                  </Button>
                )}
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="flex items-center text-sm pr-20">
            <AlertCircle className="w-4 h-4 mr-2 text-red-500" />
            <span className="text-red-700 dark:text-red-200 text-xs">
              {error}
            </span>
          </div>
        )}

        {/* Absolutely positioned refresh control */}
        {(price || error) && <RefreshControl />}
      </div>
    </div>
  );
}