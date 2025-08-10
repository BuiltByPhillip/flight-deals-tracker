"use client";

import { motion } from "framer-motion";
import RotatingText from "~/app/components/ui/effects/rotating_text";
import { SearchBar } from "~/app/components/ui/feature/search-bar";

type Props = { className?: string };

export default function HeroClient({ className }: Props) {
    return (
        <section className={`w-full px-4 ${className ?? ""}`}>
            {/* unified container */}
            <div className="mx-auto w-full max-w-7xl flex flex-col items-center gap-40">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex items-center gap-3"
                >
                    <span className="text-5xl sm:text-6xl font-black tracking-tight leading-tight">
                        Track flight prices and
                    </span>
                    <RotatingText
                        texts={[
                            "save money",
                            "travel smarter",
                            "explore more",
                            "spend less",
                            "see the world"
                        ]}
                        mainClassName="inline-flex items-center align-middle
                           px-5 md:px-6 py-3 md:py-4 rounded-xl
                           bg-primary text-primary-foreground shadow-lg
                           text-5xl sm:text-6xl tracking-tight leading-tight"
                        elementLevelClassName="font-black"
                        staggerFrom="last"
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "-120%", opacity: 0 }}
                        staggerDuration={0.02}
                        transition={{ type: "spring", damping: 30, stiffness: 400 }}
                        rotationInterval={6000}
                    />
                </motion.div>

                {/* Search bar */}
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
                    className="w-full flex justify-center"
                >
                    <SearchBar />
                </motion.div>
            </div>
        </section>
    );
}
