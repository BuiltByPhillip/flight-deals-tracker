// app/page.tsx (server or client)
import { HydrateClient } from "~/trpc/server";
import { SearchBarDesktop } from "~/app/components/ui/feature/search-bar/search-bar-desktop";
import {SearchBarWrapper} from "~/app/components/ui/feature/search-bar/search-bar-wrapper";
import {HeroSection} from "~/app/components/ui/feature/sections/hero-section";
import {FlightTrackerSection} from "~/app/components/ui/feature/sections/flight-tracker-section";
import {HowItWorksSection} from "~/app/components/ui/feature/sections/how-it-works-section";
import {FooterSection} from "~/app/components/ui/feature/sections/footer-section";

export const metadata = {
  title: "FlightMafia",
  description: "Track flight deals and get notified when prices drop for your favorite destinations. Set up personalized flight alerts and never miss a great deal.",
  openGraph: {
    title: "FlightMafia",
    description: "Track flight deals and get notified when prices drop for your favorite destinations.",
  },
};

export default async function Home() {
	return (
		<HydrateClient>
			<main className="min-h-screen bg-foreground text-foreground scroll-smooth">
                <section id="home">
                    <HeroSection/>
                </section>
                <div className="px-4 py-4 sm:px-8 sm:py-8 md:px-20 lg:px-30 xl:px-60 md:py-16">
                    <section id="flight-trackers">
                        <FlightTrackerSection/>
                    </section>
                    <section id="how-it-works">
                        <HowItWorksSection/>
                    </section>
                </div>

                <FooterSection/>
            </main>
        </HydrateClient>
    );
}
