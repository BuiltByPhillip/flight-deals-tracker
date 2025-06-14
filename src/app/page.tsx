import { auth } from "~/server/auth";
import { HydrateClient, api } from "~/trpc/server";
import {SearchBar} from "~/app/components/ui/search-bar";

export default async function Home() {
	const session = await auth();

	if (session?.user) {
		void api.post.getLatest.prefetch();
	}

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
