"use client"

import { useMediaQuery } from "usehooks-ts";
import {SearchBarDesktop} from "~/app/components/ui/feature/search-bar-desktop";
import {SearchBarMobile} from "~/app/components/ui/feature/search-bar-mobile";


export function SearchBarWrapper() {
    const isMobile = useMediaQuery("(max-width: 768px)")
    return isMobile ? <SearchBarMobile/> : <SearchBarDesktop/>
}