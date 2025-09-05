// app/page.tsx (server or client)
import { HydrateClient } from "~/trpc/server";
import { SearchBarDesktop } from "~/app/components/ui/feature/search-bar/search-bar-desktop";
import {SearchBarWrapper} from "~/app/components/ui/feature/search-bar/search-bar-wrapper";
import {HeroSection} from "~/app/components/ui/feature/hero-section";

export default async function Home() {
	return (
		<HydrateClient>
			<main className="min-h-screen bg-background text-foreground">
				<div className="min-h-screen flex justify-center">
					<HeroSection/>
				</div>

			</main>
		</HydrateClient>
	);
}
