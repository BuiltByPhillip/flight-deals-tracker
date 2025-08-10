// app/page.tsx (server or client)
import { HydrateClient } from "~/trpc/server";
import HeroClient from "./HeroClient";

export default async function Home() {
	return (
		<HydrateClient>
			<main className="min-h-screen bg-background text-foreground">
				{/* choose where it sits */}
				<HeroClient className="pt-[18vh] pb-24" />
			</main>
		</HydrateClient>
	);
}
