import { HydrateClient, api } from "~/trpc/server";
import { SearchBar } from "~/app/components/ui/search-bar";
import { auth } from "@clerk/nextjs/server";

export default async function Home() {

	// const { userId } = auth();
	//
	// if (userId) {
	// 	void api.post.getLatest.prefetch();
	// }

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
