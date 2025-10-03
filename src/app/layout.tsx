import "~/styles/globals.css";

import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "~/app/components/ui/core/theme-provider"

import { TRPCReactProvider } from "~/trpc/react";
import { Toaster } from "~/app/components/ui/core/sonner"
import { WEBSITE_NAME, WEBSITE_NAME_LOWER } from "~/lib/constants";
import { ConditionalAnalytics } from "~/app/components/ConditionalAnalytics"
import {
	ClerkProvider,
	SignInButton,
	SignUpButton,
	SignedIn,
	SignedOut,
	UserButton, useUser,
} from '@clerk/nextjs'
import {clerkAppearance} from "~/lib/clerkConfig";
import {HeaderDesktop} from "~/app/components/ui/feature/header/header-desktop";
import {api} from "~/trpc/server";
import {SessionProvider} from "~/app/components/SessionProvider";
import {RootClientLayout} from "~/app/RootClientLayout";
import {LenisProvider} from "~/app/components/LenisProvider";
import {CookieConsentBanner} from "~/app/components/ui/feature/cookie-consent-banner";

export const metadata: Metadata = {
	title: `${WEBSITE_NAME_LOWER}`,
	description: "A flight pricing tracker",
	icons: [{ rel: "icon", url: "/LogoWhite.svg" }],
	alternates: {
		canonical: "https://flightmafia.com",
	},
	openGraph: {
		title: `${WEBSITE_NAME_LOWER}`,
		description: "A flight pricing tracker",
		url: "https://flightmafia.com",
		siteName: `${WEBSITE_NAME_LOWER}`,
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: `${WEBSITE_NAME_LOWER}`,
		description: "A flight pricing tracker",
	},
};

const geist = Geist({
	subsets: ["latin"],
	variable: "--font-geist-sans",
});

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {

	return (
		<ClerkProvider
			appearance={clerkAppearance}
			publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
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
						<LenisProvider>
							<RootClientLayout>{children}</RootClientLayout>
							<ConditionalAnalytics/>
							<CookieConsentBanner/>
						</LenisProvider>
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
