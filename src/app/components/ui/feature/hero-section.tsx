"use client"

import {SearchBarWrapper} from "~/app/components/ui/feature/search-bar/search-bar-wrapper";
import {TripTypeSelector} from "~/app/components/ui/feature/trip-type-selector";
import {useSearchBarState} from "~/app/components/ui/feature/search-bar/state";


export function HeroSection() {
    const s = useSearchBarState();

    return (
    <section className="w-full text-center rounded-bl-2xl rounded-br-2xl bg-background pb-10 lg:pb-20">
        {/* Headline */}
        <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl mt-12">
            Track Flight Prices
            <span className="block text-brand">Save Money</span>
        </h1>

        {/* Subtext */}
        <div className="mt-2 px-2 text-sm sm:text-md lg:text-lg text-muted-foreground">
            <p>
                Set your target price and we'll notify you when flights drop below <br/> your budget.
                Never overpay for flights again!
            </p>
        </div>

        {/* Trip type (One Way/return) */}
        <TripTypeSelector s={s}/>

        {/* Search bar */}
        <div className="lg:flex mt-4 lg:justify-center">
            <SearchBarWrapper s={s}/>
        </div>

    </section>
    );


}