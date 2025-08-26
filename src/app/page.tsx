// app/page.tsx (server or client)
import { HydrateClient } from "~/trpc/server";
import { SearchBar } from "~/app/components/ui/feature/search-bar";

export default async function Home() {
	return (
		<HydrateClient>
			<main className="min-h-screen bg-background text-foreground">
				<div className="min-h-screen flex items-center justify-center">
					<SearchBar />
				</div>

			</main>
		</HydrateClient>
	);
}
