"use client";

import { motion } from "framer-motion";
import RotatingText from "~/app/components/ui/effects/rotating_text";
import { SearchBar } from "~/app/components/ui/feature/search-bar";

type Props = { className?: string };

export default function HeroClient({ className }: Props) {
    return (
        <section
            className={`w-full px-4 ${className ?? ""}`}
            style={{
                paddingTop: "clamp(2rem, 8vh, 6rem)", // more space from top
                paddingBottom: "4rem"
            }}
        >
            <div className="mx-auto w-full max-w-7xl flex flex-col items-center gap-40">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex items-center gap-3 flex-wrap justify-center text-center"
                >
                    <span
                        className="font-black tracking-tight leading-tight"
                        style={{
                            fontSize: "clamp(2.5rem, 5vw + 1rem, 4rem)"
                        }}
                    >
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
                        mainClassName="inline-flex items-center align-middle rounded-xl bg-primary text-primary-foreground shadow-lg font-black tracking-tight leading-tight"
                        style={{
                            fontSize: "clamp(2.5rem, 5vw + 1rem, 4rem)",
                            padding: "0.4em 0.8em"
                        }}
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
