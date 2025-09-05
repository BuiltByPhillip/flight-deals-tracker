"use client";

import { LayoutGroup, motion } from "framer-motion";
import { cn } from "~/lib/utils";
import type { useSearchBarState } from "~/app/components/ui/feature/search-bar/state";

type Props = { s: ReturnType<typeof useSearchBarState> };

export function TripTypeSelector({ s }: Props) {
    const pill = (
        <motion.span
            layoutId="triptype-pill"
            className="absolute inset-0 rounded-full bg-primary"
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
        />
    );

    return (
        <LayoutGroup>
            <div className="grid grid-cols-2 mx-auto mt-10 bg-card rounded-full overflow-hidden w-fit sm:w-55 lg:w-70">
                {/* One Way */}
                <button
                    className="relative px-4 py-2 text-center hover:cursor-pointer"
                    onClick={() => s.setTripType("one-way")}
                >
                    {s.tripType === "one-way" && pill}
                    <span
                        className={cn(
                            "relative z-10 transition-colors text-sm",
                            s.tripType === "one-way"
                                ? "text-primary-foreground"
                                : "text-muted-foreground"
                        )}
                    >
            One Way
          </span>
                </button>

                {/* Return */}
                <button
                    className="relative px-4 py-2 text-center hover:cursor-pointer"
                    onClick={() => s.setTripType("return")}
                >
                    {s.tripType === "return" && pill}
                    <span
                        className={cn(
                            "relative z-10 transition-colors text-sm",
                            s.tripType === "return"
                                ? "text-primary-foreground"
                                : "text-muted-foreground"
                        )}
                    >
            Return
          </span>
                </button>
            </div>
        </LayoutGroup>
    );
}