"use client";

import { Loader2, TrendingDown, AlertCircle, Search, Lock } from "lucide-react";
import { Button } from "~/app/components/ui/core/button";
import { cn } from "~/lib/utils";
import type { CurrentPriceState } from "~/app/hooks/useCurrentPrice";

interface CurrentPriceDisplayProps {
  state: CurrentPriceState;
  onCheckPrice: () => void;
  className?: string;
  disabled?: boolean;
  isSignedIn?: boolean;
}

export function CurrentPriceDisplay({ state, onCheckPrice, className, disabled, isSignedIn }: CurrentPriceDisplayProps) {
  const { isLoading, price, currency, error, canRefresh } = state;

  // Show a message when user has filled out the form but hasn't fetched a price yet
  const hasRequiredFields = !disabled; // disabled is true when required fields are missing

  if (!isLoading && price === null && !error && hasRequiredFields) {
    // Show authentication required message for non-signed-in users
    if (!isSignedIn) {
      return (
        <div className={cn("w-full mb-3", className)}>
          <div className="px-4 py-3 rounded-lg border border-muted bg-muted/20">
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
        <div className="px-4 py-3 rounded-lg border border-muted bg-muted/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-muted-foreground">
              <Search className="w-4 h-4 mr-2" />
              <span>Click to check current prices</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onCheckPrice}
              disabled={disabled}
              className="text-xs opacity-60 hover:opacity-100"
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
        "px-4 py-3 rounded-lg border transition-all duration-200",
        isLoading && "bg-muted/50 border-muted",
        price && !error && "bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800/30",
        error && "bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800/30"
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
                <span className="font-medium text-green-700 dark:text-green-200">
                  Current cheapest: {price} {currency}
                </span>
              </div>
              {state.fallbackInfo && (
                <span className={`text-xs ml-6 mt-1 ${
                  state.fallbackInfo.noDirectFlights
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-muted-foreground"
                }`}>
                  {state.fallbackInfo.noDirectFlights ? (
                    <>No direct flights • Min {state.fallbackInfo.minStopovers} stop{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}</>
                  ) : state.fallbackInfo.minStopovers === 0 ? (
                    <>Direct flight</>
                  ) : (
                    <>Min {state.fallbackInfo.minStopovers} stop{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}</>
                  )}
                </span>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onCheckPrice}
              disabled={disabled || !canRefresh || !isSignedIn}
              className={cn(
                "text-xs",
                !canRefresh || !isSignedIn
                  ? "opacity-40 cursor-not-allowed"
                  : "opacity-60 hover:opacity-100"
              )}
              title={!isSignedIn ? "Sign in required" : !canRefresh ? "No changes to refresh" : "Refresh price"}
            >
              {!isSignedIn ? "Sign In Required" : !canRefresh ? "Up to date" : "Refresh"}
            </Button>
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
              variant="ghost"
              size="sm"
              onClick={onCheckPrice}
              disabled={disabled}
              className="text-xs opacity-60 hover:opacity-100"
            >
              Retry
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}