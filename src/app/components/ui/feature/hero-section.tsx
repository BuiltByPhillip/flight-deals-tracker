import {SearchBarWrapper} from "~/app/components/ui/feature/search-bar/search-bar-wrapper";


export function HeroSection() {
    return (
    <section className="text-center">
        {/* Headline */}
        <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl mt-12">
            Track Flight Prices
            <span className="block text-brand">Save Money</span>
        </h1>

        {/* Subtext */}
        <div className="mt-2 px-2 text-sm text-muted-foreground">
            <p>
                Set your target price and we'll notify you when flights drop below <br/> your budget.
                Never overpay for flights again!
            </p>
        </div>

        {/* Search bar */}
        <SearchBarWrapper/>
    </section>
    );


}