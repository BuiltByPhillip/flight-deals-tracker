// app/page.tsx (server or client)
import { HydrateClient } from "~/trpc/server";
import { SearchBarDesktop } from "~/app/components/ui/feature/search-bar-desktop";
import {SearchBarWrapper} from "~/app/components/ui/feature/search-bar-wrapper";

export default async function Home() {
	return (
		<HydrateClient>
			<main className="min-h-screen bg-background text-foreground">
				<div className="min-h-screen flex items-center justify-center">
					<SearchBarWrapper/>
				</div>

			</main>
		</HydrateClient>
	);
}
