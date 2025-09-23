"use client";

import { Loader2, TrendingDown, AlertCircle, Search } from "lucide-react";
import { Button } from "~/app/components/ui/core/button";
import { cn } from "~/lib/utils";
import type { CurrentPriceState } from "~/app/hooks/useCurrentPrice";

interface CurrentPriceDisplayProps {
  state: CurrentPriceState;
  onCheckPrice: () => void;
  className?: string;
  disabled?: boolean;
}

export function CurrentPriceDisplay({ state, onCheckPrice, className, disabled }: CurrentPriceDisplayProps) {
  const { isLoading, price, currency, error } = state;

  // Show the check price button if no data or error
  if (!isLoading && price === null && !error) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={onCheckPrice}
        disabled={disabled}
        className={cn(
          "w-full mb-3 text-sm border-dashed hover:border-solid transition-all duration-200",
          className
        )}
      >
        <Search className="w-4 h-4 mr-2" />
        Check Current Price
      </Button>
    );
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
              {state.fallbackInfo?.noDirectFlights && (
                <span className="text-xs text-amber-600 dark:text-amber-400 ml-6 mt-1">
                  No direct flights • Min {state.fallbackInfo.minStopovers} stop{state.fallbackInfo.minStopovers !== 1 ? 's' : ''}
                </span>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onCheckPrice}
              disabled={disabled}
              className="text-xs opacity-60 hover:opacity-100"
            >
              Refresh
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