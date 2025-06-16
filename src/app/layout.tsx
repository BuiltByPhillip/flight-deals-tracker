import "~/styles/globals.css";
import Image from "next/image";

import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "~/app/components/ui/theme-provider"
import {
	NavigationMenu, NavigationMenuContent,
	NavigationMenuItem, NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger
} from "~/app/components/ui/navigation-menu"

import { TRPCReactProvider } from "~/trpc/react";
import { Button } from "./components/ui/button";
import {
	ClerkProvider,
	SignInButton,
	SignUpButton,
	SignedIn,
	SignedOut,
	UserButton,
} from '@clerk/nextjs'
import {clerkAppearance} from "~/lib/clerkConfig";

export const metadata: Metadata = {
	title: "DealsByPhil",
	description: "A flight pricing tracker",
	icons: [{ rel: "icon", url: "/LogoWhite.svg" }],
};

const geist = Geist({
	subsets: ["latin"],
	variable: "--font-geist-sans",
});

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<ClerkProvider
			appearance={clerkAppearance}
			localization={{
				signIn: {
					start: {
						title: "Welcome to DealsByPhil",
						subtitle: "Login to access your flight trackers",
					},
				},
				signUp: {
					start: {
						title: "Join DealsByPhil",
						subtitle: "Create your account and start tracking flight deals",
					},
				},
			}}>
			<html lang="en" className={`${geist.variable}`} suppressHydrationWarning>
			<body>
			<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
				<header className="items-center flex justify-between px-100 py-2">
					<a href="/" className="flex items-center space-x-2">
						<Image
							src="/LogoBlack.svg"
							alt="DealsByPhil logo (lightmode)"
							width={40}
							height={40}
							className="block dark:hidden"
						/>
						<Image
							src="/LogoWhite.svg"
							alt="DealsByPhil logo (darkmode)"
							width={40}
							height={40}
							className="hidden dark:block"
						/>
					</a>

					<div>
						<NavigationMenu>
							<NavigationMenuList>
								<NavigationMenuItem>
									<NavigationMenuLink>Homepage</NavigationMenuLink>
								</NavigationMenuItem>
								<NavigationMenuItem>
									<NavigationMenuLink>Current Flight Alerts</NavigationMenuLink>
								</NavigationMenuItem>
								<NavigationMenuItem>
									<NavigationMenuLink>About</NavigationMenuLink>
								</NavigationMenuItem>
							</NavigationMenuList>
						</NavigationMenu>
					</div>

					<div className="flex space-x-4">
						<SignedOut>
							<SignInButton mode="modal">
								<Button variant="default">Login</Button>
							</SignInButton>
							<SignUpButton mode="modal">
								<Button variant="secondary">Create login</Button>
							</SignUpButton>
						</SignedOut>
						<SignedIn>
							<UserButton/>
						</SignedIn>

					</div>

				</header>
				<TRPCReactProvider>
					{children}
				</TRPCReactProvider>
			</ThemeProvider>

			</body>
			</html>
		</ClerkProvider>

	);
}
