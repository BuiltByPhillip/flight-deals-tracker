import {SearchBarWrapper} from "~/app/components/ui/feature/search-bar-wrapper";


export function HeroSection() {
    return (
    <section className="text-center">
        {/* Headline */}
        <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
            Track Flight Prices
            <span className="block text-brand">Save Money</span>
        </h1>

        {/* Subtext */}
        <p>
            Set your target price and we'll notify you when flights drop below your budget.
            Never overpay for flights again.
        </p>

        {/* Search bar */}
        <SearchBarWrapper/>
    </section>
    );


}