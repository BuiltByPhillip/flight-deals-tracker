"use client"

import {SearchBarDesktop} from "~/app/components/ui/feature/search-bar/search-bar-desktop";
import {SearchBarMobile} from "~/app/components/ui/feature/search-bar/search-bar-mobile";
import {useIsMobile} from "~/app/hooks/useIsMobile";

export function SearchBarWrapper() {
    const isMobile = useIsMobile()

    if (isMobile === null) return null;
    return isMobile ? <SearchBarMobile/> : <SearchBarDesktop/>
}