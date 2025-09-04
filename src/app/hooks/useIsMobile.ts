"use client";

import { useEffect, useState } from "react";

export function useIsMobile(breakpoint: number = 1024) {
    const [isMobile, setIsMobile] = useState<boolean | null>(null);

    useEffect(() => {
        const query = `(max-width: ${breakpoint}px)`;
        const mql = window.matchMedia(query);

        const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);

        // Set initial value
        setIsMobile(mql.matches);

        mql.addEventListener("change", handleChange);
        return () => mql.removeEventListener("change", handleChange);
    }, [breakpoint]);

    return isMobile;
}
