"use client"

import { useMediaQuery } from "usehooks-ts";
import {SearchBarDesktop} from "~/app/components/ui/feature/search-bar-desktop";
import {SearchBarMobile} from "~/app/components/ui/feature/search-bar-mobile";

import { useEffect, useState } from "react";

function useMediaQuerySSR(query: string) {
    const [matches, setMatches] = useState<boolean | null>(null); // null during SSR

    useEffect(() => {
        const mql = window.matchMedia(query);
        const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
        setMatches(mql.matches);                     // set initial value on mount
        mql.addEventListener("change", onChange);
        return () => mql.removeEventListener("change", onChange);
    }, [query]);

    return matches;
}

export function SearchBarWrapper() {
    const isMobile = useMediaQuerySSR("(max-width: 768px)")
    return isMobile ? <SearchBarMobile/> : <SearchBarDesktop/>
}