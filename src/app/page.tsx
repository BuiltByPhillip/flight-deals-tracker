// app/page.tsx (server or client)
import { HydrateClient } from "~/trpc/server";
import { SearchBarDesktop } from "~/app/components/ui/feature/search-bar/search-bar-desktop";
import {SearchBarWrapper} from "~/app/components/ui/feature/search-bar/search-bar-wrapper";
import {HeroSection} from "~/app/components/ui/feature/sections/hero-section";
import {FlightTrackerSection} from "~/app/components/ui/feature/sections/flight-tracker-section";

export default async function Home() {
	return (
		<HydrateClient>
			<main className="min-h-screen bg-foreground text-foreground scroll-smooth">
                <HeroSection/>
                <FlightTrackerSection/>
			</main>
		</HydrateClient>
	);
}
