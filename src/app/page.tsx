import { HydrateClient, api } from "~/trpc/server";
import { SearchBar } from "~/app/components/ui/feature/search-bar";
import { auth } from "@clerk/nextjs/server";

export default async function Home() {

	await api.user.getMe.prefetch()


	return (
		<HydrateClient>
			<main className="min-h-screen bg-background text-foreground">
				<div className="min-h-screen flex items-center justify-center">
					<SearchBar></SearchBar>
				</div>

			</main>
		</HydrateClient>
	);
}
