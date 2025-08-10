import { HydrateClient, api } from "~/trpc/server";
import { SearchBar } from "~/app/components/ui/feature/search-bar";
import { auth } from "@clerk/nextjs/server";
import RotatingText from "~/app/components/ui/effects/rotating_text";

export default async function Home() {
	return (
		<HydrateClient>
			<main className="min-h-screen bg-background text-foreground">
				<div className="relative min-h-screen">
					{/* Title near top */}
					<div className="absolute inset-x-0 top-[18vh] flex justify-center">
						<div className="flex items-center gap-2">
							<span className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
								Track. Discover. Fly
							</span>
							<RotatingText
								texts={['smarter', 'cheaper', 'further', 'faster', 'happier']}
								mainClassName="inline-flex items-center align-middle
                   px-4 md:px-5 py-2 md:py-3 rounded-xl
                   bg-primary text-primary-foreground shadow-lg
                   text-4xl sm:text-5xl tracking-tight leading-tight"
								elementLevelClassName="font-black"
								staggerFrom="last"
								initial={{y: '100%', opacity: 0}}
								animate={{y: 0, opacity: 1}}
								exit={{y: '-120%', opacity: 0}}
								staggerDuration={0.02}
								transition={{type: 'spring', damping: 30, stiffness: 400}}
								rotationInterval={6000}
							/>
						</div>


					</div>

					{/* Search bar stays perfectly centered */}
					<div className="grid min-h-screen place-items-center">
						<SearchBar/>
					</div>
				</div>
			</main>
		</HydrateClient>
	);
}

