"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useOutsideClick } from "~/app/hooks/useOutsideClick";
import {PlaneLanding, PlaneTakeoff} from "lucide-react";
import {useUser, SignInButton} from "@clerk/nextjs";
import type {Card} from "~/server/dto/card";
import {useFlightTrackerCards} from "~/app/hooks/useFlightTrackerCards";
import {FlightTrackerCardSkeleton} from "~/app/components/ui/feature/flight-tracker-card-skeleton";
import {Button} from "~/app/components/ui/core/button";
import { scrollToElement } from "~/app/components/LenisProvider";
import { api } from "~/trpc/react";
import { toast } from "sonner";
import { Trash2, Loader2 } from "lucide-react";

interface ExpandableCardProps {
    showAll: boolean;
    setShowAll: (show: boolean) => void;
}

export function ExpandableCard({ showAll, setShowAll }: ExpandableCardProps) {
    const { isSignedIn } = useUser();
    const { cards, isLoading, newlyAddedCards } = useFlightTrackerCards();
    const utils = api.useUtils();
    const deleteFlightTracker = api.flightTrackers.delete.useMutation();

    const [active, setActive] = useState<Card | null>(
        null
    );
    const id = useId();
    const ref = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLUListElement>(null);
    const isInView = useInView(containerRef, { once: true, amount: 0.2 });

    const INITIAL_CARD_COUNT = 3;
    const displayedCards = showAll ? cards : cards?.slice(0, INITIAL_CARD_COUNT);

    useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setActive(null);
            }
        }

        if (active && typeof active === "object") {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [active]);

    useOutsideClick(ref, () => setActive(null));

    const handleDeleteCard = async (cardId: string) => {
        try {
            await deleteFlightTracker.mutateAsync({ id: cardId });
            toast.success("Flight tracker deleted successfully");
            setActive(null); // Close the modal
            // Invalidate and refetch the cards query to update the UI
            await utils.flightTrackers.getCards.invalidate();
        } catch (error) {
            toast.error("Failed to delete flight tracker");
            console.error("Delete error:", error);
        }
    };

    return (
        <>
            <AnimatePresence>
                {active && typeof active === "object" && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/20 h-full w-full z-10"
                    />
                )}
            </AnimatePresence>
            <AnimatePresence>
                {active && typeof active === "object" ? (
                    <div className="fixed inset-0 grid place-items-center z-[100]">
                        <motion.button
                            key={`button-${active.id}-${id}`}
                            layout
                            initial={{
                                opacity: 0,
                            }}
                            animate={{
                                opacity: 1,
                            }}
                            exit={{
                                opacity: 0,
                                transition: {
                                    duration: 0.05,
                                },
                            }}
                            className="flex absolute top-2 right-2 lg:hidden items-center justify-center bg-white rounded-full h-6 w-6"
                            onClick={() => setActive(null)}
                        >
                            <CloseIcon />
                        </motion.button>
                        <motion.div
                            layoutId={`card-${active.id}-${id}`}
                            ref={ref}
                            className="w-full max-w-[500px] h-full md:h-fit md:max-h-[90%] flex flex-col bg-white dark:bg-neutral-900 sm:rounded-3xl overflow-hidden"
                        >
                            <motion.div layoutId={`image-${active.id}-${id}`}>
                                <img
                                    width={200}
                                    height={200}
                                    src={active.srcImage}
                                    alt={`${active.departureMunicipality} to ${active.destinationMunicipality}`}
                                    className="w-full h-80 lg:h-80 sm:rounded-tr-lg sm:rounded-tl-lg object-cover object-top"
                                />
                            </motion.div>

                            <div>
                                <div className="flex justify-between items-start p-4">
                                    <div className="">
                                        <motion.h3
                                            layoutId={`title-${active.id}-${id}`}
                                            className="font-medium text-neutral-700 dark:text-neutral-200 text-base"
                                        >
                                            {active.departureMunicipality} → {active.destinationMunicipality}
                                        </motion.h3>
                                        <motion.p
                                            layoutId={`description-${active.id}-${id}`}
                                            className="text-neutral-600 dark:text-neutral-400 text-base"
                                        >
                                            {active.flyFrom} to {active.flyTo} • {active.price} {active.currency}
                                        </motion.p>
                                    </div>

                                    <div className="flex gap-2 items-center">
                                        {active.flightLink && (
                                            <motion.a
                                                layout
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                href={active.flightLink}
                                                target="_blank"
                                                className="px-4 py-3 text-sm rounded-full font-bold bg-green-500 text-white"
                                            >
                                                Book Flight
                                            </motion.a>
                                        )}
                                        <motion.button
                                            layout
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            onClick={() => handleDeleteCard(active.id)}
                                            disabled={deleteFlightTracker.isPending}
                                            className="p-3 text-sm rounded-full font-bold bg-red-500 hover:bg-red-600 text-white transition-colors disabled:pointer-events-none"
                                            title={deleteFlightTracker.isPending ? "Deleting..." : "Delete flight tracker"}
                                        >
                                            {deleteFlightTracker.isPending ? (
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                            ) : (
                                                <Trash2 className="w-4 h-4" />
                                            )}
                                        </motion.button>
                                    </div>
                                </div>
                                <div className="pt-4 relative px-4">
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="text-neutral-600 text-xs md:text-sm lg:text-base h-40 md:h-fit pb-10 flex flex-col items-start gap-4 overflow-auto dark:text-neutral-400 [mask:linear-gradient(to_bottom,white,white,transparent)] [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch]"
                                    >
                                        <div className="flex flex-col gap-2">
                                            <p><strong>Departure:</strong> {new Date(active.startDate).toLocaleDateString('en-GB')}</p>
                                            {active.endDate && <p><strong>Return:</strong> {new Date(active.endDate).toLocaleDateString('en-GB')}</p>}
                                            <p><strong>Route:</strong> {active.flyFrom} → {active.flyTo}</p>
                                            <p><strong>Price:</strong> {active.price} {active.currency}</p>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                ) : null}
            </AnimatePresence>
            <ul ref={containerRef} className="grid grid grid-cols-[repeat(auto-fit,minmax(350px,auto))] max-w-6xl justify-center mx-auto gap-10 relative min-h-[400px]">
                {!isSignedIn ? (
                    <>
                        {/* Background skeleton cards with blur */}
                        <div className="absolute inset-0 z-0 blur-sm opacity-30">
                            {/* Mobile: Single centered card */}
                            <div className="flex justify-center items-center h-full sm:hidden">
                                <ScrollTriggeredSkeleton key="bg-skeleton-mobile" index={0} isInView={isInView} />
                            </div>

                            {/* Desktop: Grid of 3 cards */}
                            <div className="hidden sm:grid grid-cols-[repeat(auto-fit,minmax(350px,auto))] gap-10 justify-center">
                                {Array.from({ length: 3 }).map((_, index) => (
                                    <ScrollTriggeredSkeleton key={`bg-skeleton-${index}`} index={index} isInView={isInView} />
                                ))}
                            </div>
                        </div>

                        {/* Overlay message with login button */}
                        <div className="absolute inset-0 z-10 flex items-center justify-center">
                            <motion.div
                                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
                                transition={{
                                    duration: 0.6,
                                    ease: [0.25, 0.46, 0.45, 0.94],
                                    delay: isInView ? 0.3 : 0
                                }}
                                className="text-center text-background bg-foreground/95 backdrop-blur-md rounded-2xl p-8 max-w-md mx-4 shadow-xl"
                            >
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{
                                        duration: 0.5,
                                        ease: [0.25, 0.46, 0.45, 0.94],
                                        delay: isInView ? 0.5 : 0
                                    }}
                                    className="text-xl font-semibold mb-2"
                                >
                                    Sign in to view your flight trackers
                                </motion.p>
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{
                                        duration: 0.5,
                                        ease: [0.25, 0.46, 0.45, 0.94],
                                        delay: isInView ? 0.6 : 0
                                    }}
                                    className="text-sm text-muted-foreground mb-6"
                                >
                                    Create an account to start tracking flight deals
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{
                                        duration: 0.5,
                                        ease: [0.25, 0.46, 0.45, 0.94],
                                        delay: isInView ? 0.7 : 0
                                    }}
                                >
                                    <SignInButton mode="modal">
                                        <Button variant="outline" className="bg-foreground/95 text-background border-background/30 hover:bg-[var(--muted-searchbar)] hover:text-foreground transition-colors duration-300 ease-in-out">
                                            Sign In
                                        </Button>
                                    </SignInButton>
                                </motion.div>
                            </motion.div>
                        </div>
                    </>
                ) : isLoading ? (
                    // Show 3 skeleton cards while loading
                    Array.from({ length: 3 }).map((_, index) => (
                        <FlightTrackerCardSkeleton key={`skeleton-${index}`} index={index} />
                    ))
                ) : cards?.length === 0 ? (
                    // Show message when no cards exist for signed-in user
                    <div className="text-center text-background col-span-full py-8">
                        <p className="text-lg mb-2">No flight trackers yet</p>
                        <p className="text-sm text-muted-foreground">Use the search bar above to create your first flight tracker</p>
                    </div>
                ) : (
                    <AnimatePresence mode="popLayout">
                        {displayedCards?.map((card, index) => {
                            const isNewCard = newlyAddedCards.has(card.id);
                            const isExtraCard = index >= INITIAL_CARD_COUNT;
                            // Calculate reverse exit delay for collapsing animation
                            const totalExtraCards = Math.max(0, (cards?.length || 0) - INITIAL_CARD_COUNT);
                            const extraIndex = index - INITIAL_CARD_COUNT;
                            // Cap the animation to a reasonable duration (max 2 seconds for the first card)
                            const maxDelay = 2; // 2 seconds max
                            const delayPerCard = Math.min(0.1, maxDelay / totalExtraCards);
                            const reverseExitDelay = isExtraCard ? (totalExtraCards - 1 - extraIndex) * delayPerCard : 0;

                            return (
                                <FlightTrackerCard
                                    key={card.id}
                                    card={card}
                                    index={index}
                                    isNewCard={isNewCard}
                                    isExtraCard={isExtraCard}
                                    reverseExitDelay={reverseExitDelay}
                                    id={id}
                                    setActive={setActive}
                                />
                            );
                        })}
                    </AnimatePresence>
                )}
            </ul>

            {/* Show Less Button at bottom - only when all cards are shown */}
            {showAll && (
                <motion.div
                    className="flex justify-center mt-8 relative z-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                >
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button
                            variant="outline"
                            onClick={() => {
                                setShowAll(false);
                                scrollToElement("flight-trackers");
                            }}
                            className="!border-1 !border-background text-background hover:text-foreground"
                        >
                            Show Less
                        </Button>
                    </motion.div>
                </motion.div>
            )}
        </>
    );
}

const FlightTrackerCard = ({ card, index, isNewCard, isExtraCard, reverseExitDelay, id, setActive }: {
    card: Card;
    index: number;
    isNewCard: boolean;
    isExtraCard?: boolean;
    reverseExitDelay: number;
    id: string;
    setActive: (card: Card) => void;
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(cardRef, { once: true, amount: 0.3 });

    // Calculate animation delay - extra cards get their own staggered animation
    const getAnimationDelay = () => {
        if (isNewCard) return 0;
        if (isExtraCard) {
            // For extra cards, reset the index to start staggering from 0
            const extraIndex = index - 3;
            return extraIndex * 0.15;
        }
        return index * 0.15;
    };

    return (
        <motion.div
            ref={cardRef}
            key={`wrapper-${card.id}`}
            initial={{ opacity: 0, y: 60, scale: 0.8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.8 }}
            exit={{
                opacity: 0,
                y: -30,
                scale: 0.8,
                transition: {
                    duration: 0.4,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    delay: reverseExitDelay
                }
            }}
            whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2, ease: "easeOut" }
            }}
            transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: getAnimationDelay()
            }}
        >
            <motion.div
                layoutId={`card-${card.id}-${id}`}
                key={card.id}
                onClick={() => setActive(card)}
                className="flex flex-col rounded-xl cursor-pointer h-90 w-90"
            >
                <div className="flex flex-col w-full h-full overflow-hidden">
                    <motion.div layoutId={`image-${card.id}-${id}`}
                                className="relative rounded-2xl overflow-hidden h-full w-full">
                        <img
                            src={card.srcImage}
                            alt={`${card.departureMunicipality} to ${card.destinationMunicipality}`}
                            className="h-full w-full object-cover object-top"
                        />
                        {/* Overlay Container */}
                        <div className="absolute bottom-0 w-full h-34">

                            {/* Blur Background */}
                            <div className="w-full h-full absolute inset-0 backdrop-blur-md mask-to-t"/>

                            {/* Text Content */}
                            <div className="flex justify-between absolute inset-x-0 bottom-0 z-10 px-3 py-3">
                                {/* Left text content */}
                                <div className="flex flex-col">
                                    <div className="flex">
                                        <h3 className="font-bold pr-2">
                                            {card.flyFrom}
                                        </h3>
                                        <PlaneTakeoff/>
                                    </div>

                                    <span className="text-xs">
                                        {card.departureMunicipality}
                                    </span>

                                    <span className="text-muted-foreground text-xs">
                                        {new Date(card.startDate).toLocaleDateString('en-GB')}
                                    </span>
                                </div>

                                {/* Right text content */}
                                <div className="flex flex-col text-right">
                                    <div className="flex justify-end">
                                        <PlaneLanding/>
                                        <h3 className="font-bold pl-2">
                                            {card.flyTo}
                                        </h3>
                                    </div>

                                    <span className="text-xs">
                                        {card.destinationMunicipality}
                                    </span>

                                    <span className="text-muted-foreground text-xs">
                                        {card.endDate ? new Date(card.endDate).toLocaleDateString('en-GB') : 'One way'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const ScrollTriggeredSkeleton = ({ index, isInView }: { index: number; isInView: boolean }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.8 }}
            transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: isInView ? index * 0.15 : 0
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
};

export const CloseIcon = () => {
    return (
        <motion.svg
            initial={{
                opacity: 0,
            }}
            animate={{
                opacity: 1,
            }}
            exit={{
                opacity: 0,
                transition: {
                    duration: 0.05,
                },
            }}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 text-black"
        >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M18 6l-12 12" />
            <path d="M6 6l12 12" />
        </motion.svg>
    );
};
