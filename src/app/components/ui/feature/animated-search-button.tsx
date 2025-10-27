"use client";

import { Search, Check, X, Loader2 } from "lucide-react";
import { Button } from "~/app/components/ui/core/button";
import { cn } from "~/lib/utils";
import { useRippleEffect, type ButtonState } from "~/app/hooks/useRippleEffect";
import { useState, useEffect } from "react";

interface AnimatedSearchButtonProps extends React.ComponentProps<typeof Button> {
  showLabel?: boolean;
  state?: ButtonState;
  onStateChange?: (state: ButtonState, errorMessage?: string) => void;
  errorMessage?: string;
  showErrorMessage?: boolean;
}

export function AnimatedSearchButton({
  showLabel,
  state = 'idle',
  onStateChange,
  onClick,
  className,
  disabled,
  errorMessage,
  showErrorMessage = true,
  ...props
}: AnimatedSearchButtonProps) {
  const { rippleRef, createRipple } = useRippleEffect({
    color: "rgba(0, 0, 0, 0.4)",
    duration: 700
  });

  const [internalState, setInternalState] = useState<ButtonState>('idle');
  const [internalErrorMessage, setInternalErrorMessage] = useState<string>('');
  const currentState = state !== 'idle' ? state : internalState;
  const currentErrorMessage = errorMessage || internalErrorMessage;

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    if (currentState === 'loading') return;

    createRipple(event);

    if (onClick) {
      setInternalState('loading');
      onStateChange?.('loading');

      try {
        await onClick(event);
        setInternalState('success');
        setInternalErrorMessage('');
        onStateChange?.('success');

        // Reset to idle after success animation
        setTimeout(() => {
          setInternalState('idle');
          onStateChange?.('idle');
        }, 2000);
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'An unknown error occurred';
        setInternalState('error');
        setInternalErrorMessage(errorMsg);
        onStateChange?.('error', errorMsg);

        // Reset to idle after error animation
        setTimeout(() => {
          setInternalState('idle');
          setInternalErrorMessage('');
          onStateChange?.('idle');
        }, 4000);
      }
    }
  };

  const getIcon = () => {
    switch (currentState) {
      case 'loading':
        return (
          <Loader2
            size={16}
            className="animate-spin"
          />
        );
      case 'success':
        return (
          <Check
            size={16}
          />
        );
      case 'error':
        return (
          <X
            size={16}
            className="animate-in zoom-in-50 duration-300"
          />
        );
      default:
        return <Search size={16} />;
    }
  };

  const getLabel = () => {
    switch (currentState) {
      case 'loading':
        return 'Creating flight tracker...';
      case 'success':
        return 'Flight tracker added';
      case 'error':
        return currentErrorMessage || 'Failed';
      default:
        return 'Create flight tracker';
    }
  };

  const isDisabled = disabled || currentState === 'loading';

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <Button
        ref={rippleRef}
        variant="searchIcon"
        size="icon"
        onClick={handleClick}
        disabled={isDisabled}
        className={cn(
          "transition-all duration-300",
          className
        )}
        {...props}
      >
        {getIcon()}
        <span
          className={cn(
            "transition-all duration-300",
            showLabel ? "inline" : "hidden group-hover:inline"
          )}
        >
          {getLabel()}
        </span>
      </Button>

    </div>
  );
}