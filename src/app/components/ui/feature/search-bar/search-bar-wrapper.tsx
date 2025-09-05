"use client"

import {SearchBarDesktop} from "~/app/components/ui/feature/search-bar/search-bar-desktop";
import {SearchBarMobile} from "~/app/components/ui/feature/search-bar/search-bar-mobile";

export function SearchBarWrapper() {
    return (
        <div>
            <div className="lg:hidden"><SearchBarMobile/></div>
            <div className="hidden lg:block"><SearchBarDesktop/></div>
        </div>

    );
}