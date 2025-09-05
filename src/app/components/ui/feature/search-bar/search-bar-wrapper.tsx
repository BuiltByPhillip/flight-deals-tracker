"use client"

import {SearchBarDesktop} from "~/app/components/ui/feature/search-bar/search-bar-desktop";
import {SearchBarMobile} from "~/app/components/ui/feature/search-bar/search-bar-mobile";
import type {useSearchBarState} from "~/app/components/ui/feature/search-bar/state";

interface SearchBarWrapperProps {
    s: ReturnType<typeof useSearchBarState>
}

export function SearchBarWrapper({s}: SearchBarWrapperProps) {

    return (
        <div>
            <div className="lg:hidden"><SearchBarMobile s={s}/></div>
            <div className="hidden lg:block"><SearchBarDesktop s={s}/></div>
        </div>

    );
}