import "~/styles/globals.css";
import Image from "next/image";

import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "~/app/components/ui/core/theme-provider"

import { TRPCReactProvider } from "~/trpc/react";
import { Button } from "./components/ui/core/button";
import { NavigationMenu } from "./components/ui/feature/navigation-menu"
import { Toaster } from "~/app/components/ui/core/sonner"
import { WEBSITE_NAME, WEBSITE_NAME_LOWER } from "~/lib/constants";
import { Analytics } from "@vercel/analytics/next"
import {
	ClerkProvider,
	SignInButton,
	SignUpButton,
	SignedIn,
	SignedOut,
	UserButton, useUser,
} from '@clerk/nextjs'
import {clerkAppearance} from "~/lib/clerkConfig";
import {Header} from "~/app/components/ui/feature/header";
import {api} from "~/trpc/server";
import {SessionProvider} from "~/app/components/SessionProvider";

export const metadata: Metadata = {
	title: `${WEBSITE_NAME_LOWER}`,
	description: "A flight pricing tracker",
	icons: [{ rel: "icon", url: "/LogoWhite.svg" }],
};

const geist = Geist({
	subsets: ["latin"],
	variable: "--font-geist-sans",
});

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {

	return (
		<ClerkProvider
			appearance={clerkAppearance}
			localization={{
				signIn: {
					start: {
						title: `Welcome to ${WEBSITE_NAME}`,
						subtitle: "Login to access your flight trackers",
					},
				},
				signUp: {
					start: {
						title: `Join ${WEBSITE_NAME}`,
						subtitle: "Create your account and start tracking flight deals",
					},
				},
			}}>
			<html lang="en" className={`${geist.variable}`} suppressHydrationWarning>
			<body>
			<ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem disableTransitionOnChange>
				<TRPCReactProvider>
					<SessionProvider>
						<Header/>
						{children}
						<Analytics/>
					</SessionProvider>

				</TRPCReactProvider>
			</ThemeProvider>
			<Toaster position="top-center" toastOptions={{
				style: {
					marginTop: "50px",
				}
			}}/>
			</body>
			</html>
		</ClerkProvider>

	);
}
