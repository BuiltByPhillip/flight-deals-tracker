"use client"


import Image from "next/image";
import { NavigationMenu } from "~/app/components/ui/feature/navigation-menu";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { Button } from "~/app/components/ui/core/button";
import { TextScramble } from "~/app/components/ui/effects/text-scramble";
import { WEBSITE_NAME } from "~/lib/constants";


export function HeaderDesktop() {
    const { isSignedIn } = useUser()

    const navItems = [
        { label: "Home", href: "#home" },
        { label: "Flight Trackers", href: "#flight-trackers"},
        { label: "How it Works", href: "#how-it-works"},
    ];

    return (
        <header className="w-full px-4 py-3 lg:px-32 lg:py-4">
            <div className="flex items-center justify-between bg-card w-full rounded-2xl py-4 px-4">
                <a href="/public" className="flex items-center space-x-2">
                    <Image
                        src="/LogoBlack.svg"
                        alt={`${WEBSITE_NAME} logo (lightmode)`}
                        width={40}
                        height={40}
                        className="block dark:hidden"
                    />
                    <Image
                        src="/LogoWhite.svg"
                        alt={`${WEBSITE_NAME} logo (darkmode)`}
                        width={40}
                        height={40}
                        className="hidden dark:block"
                    />
                    <TextScramble className="font-geist-mono text-xl uppercase">{WEBSITE_NAME}</TextScramble>
                </a>

                <div className="absolute left-1/2 transform -translate-x-1/2">
                    <NavigationMenu items={navItems} isLoggedIn={isSignedIn || false}/>
                </div>

                <div className="flex gap-2">
                    <SignedOut>
                        <SignInButton mode="modal">
                            <Button variant="outline" className="bg-card border-border hover:bg-[var(--muted-searchbar)] transition-colors duration-300 ease-in-out">Login</Button>
                        </SignInButton>
                        <SignUpButton mode="modal">
                            <Button variant="default">Create login</Button>
                        </SignUpButton>
                    </SignedOut>
                    <SignedIn>
                        <UserButton/>
                    </SignedIn>
                </div>

            </div>
        </header>
    );
}