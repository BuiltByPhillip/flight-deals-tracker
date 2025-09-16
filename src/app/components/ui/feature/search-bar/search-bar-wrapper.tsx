"use client"

import { motion } from "motion/react";
import {SearchBarDesktop} from "~/app/components/ui/feature/search-bar/search-bar-desktop";
import {SearchBarMobile} from "~/app/components/ui/feature/search-bar/search-bar-mobile";
import type {useSearchBarState} from "~/app/components/ui/feature/search-bar/state";

interface SearchBarWrapperProps {
    s: ReturnType<typeof useSearchBarState>
}

export function SearchBarWrapper({s}: SearchBarWrapperProps) {

    return (
        <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.3
            }}
        >
            <div><SearchBarMobile s={s}/></div>
            {/*<div className="hidden xl:block"><SearchBarDesktop s={s}/></div>*/}
        </motion.div>

    );
}