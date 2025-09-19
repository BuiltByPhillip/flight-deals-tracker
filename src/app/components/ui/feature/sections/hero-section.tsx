"use client"

import { motion } from "motion/react";
import {SearchBarWrapper} from "~/app/components/ui/feature/search-bar/search-bar-wrapper";
import {TripTypeSelector} from "~/app/components/ui/feature/trip-type-selector";
import {useSearchBarState} from "~/app/components/ui/feature/search-bar/state";


export function HeroSection() {
    const s = useSearchBarState();

    return (
    <section className="w-full text-center rounded-bl-2xl rounded-br-2xl bg-background pb-10 lg:pb-20">
        {/* Headline */}
        <motion.h1
            className="text-4xl font-bold sm:text-5xl lg:text-6xl mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
        >
            Track Flight Prices
            <span className="block text-brand">Save Money</span>
        </motion.h1>

        {/* Subtext */}
        <motion.div
            className="mt-2 px-2 text-sm sm:text-md lg:text-lg text-muted-foreground max-w-sm sm:max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.1
            }}
        >
            <p>
                Set your target price and we'll notify you when flights drop below{" "}
                <span className="hidden sm:inline"><br/></span>
                your budget. Never overpay for flights again!
            </p>
        </motion.div>

        {/* Trip type (One Way/return) */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.2
            }}
        >
            <TripTypeSelector s={s}/>
        </motion.div>

        {/* Search bar */}
        <div className="lg:flex mt-4 lg:justify-center">
            <SearchBarWrapper s={s}/>
        </div>

    </section>
    );


}