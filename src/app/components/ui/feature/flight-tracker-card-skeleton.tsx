"use client";

import { motion } from "motion/react";

export function FlightTrackerCardSkeleton({ index }: { index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: index * 0.15
            }}
            className="flex flex-col rounded-xl h-90 w-90"
        >
            <div className="flex flex-col w-full h-full overflow-hidden">
                <div className="relative rounded-2xl overflow-hidden h-full w-full bg-gray-200 animate-pulse">
                    {/* Image skeleton */}
                    <div className="h-full w-full bg-gradient-to-br from-gray-200 to-gray-300" />

                    {/* Overlay Container */}
                    <div className="absolute bottom-0 w-full h-34">
                        {/* Blur Background */}
                        <div className="w-full h-full absolute inset-0 backdrop-blur-md bg-black/20" />

                        {/* Text Content Skeleton */}
                        <div className="flex justify-between absolute inset-x-0 bottom-0 z-10 px-3 py-3">
                            {/* Left text content skeleton */}
                            <div className="flex flex-col space-y-2">
                                <div className="flex items-center space-x-2">
                                    <div className="h-4 w-12 bg-white/40 rounded animate-pulse" />
                                    <div className="h-4 w-4 bg-white/40 rounded animate-pulse" />
                                </div>
                                <div className="h-3 w-20 bg-white/30 rounded animate-pulse" />
                                <div className="h-3 w-16 bg-white/30 rounded animate-pulse" />
                            </div>

                            {/* Right text content skeleton */}
                            <div className="flex flex-col text-right space-y-2">
                                <div className="flex items-center justify-end space-x-2">
                                    <div className="h-4 w-4 bg-white/40 rounded animate-pulse" />
                                    <div className="h-4 w-12 bg-white/40 rounded animate-pulse" />
                                </div>
                                <div className="h-3 w-20 bg-white/30 rounded animate-pulse" />
                                <div className="h-3 w-16 bg-white/30 rounded animate-pulse" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}