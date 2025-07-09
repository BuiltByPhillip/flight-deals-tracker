"use client"


import Image from "next/image";
import { NavigationMenu } from "~/app/components/ui/feature/navigation-menu";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { Button } from "~/app/components/ui/core/button";
import { TextScramble } from "~/app/components/ui/effects/text-scramble";
import { WEBSITE_NAME } from "~/lib/constants";


export function Header() {
    const { isSignedIn } = useUser()

    const navItems = [
        { label: "Home", href: "/" },
        { label: "Flight Alerts", href: "/alerts", requiresAuth: true},
        { label: "About", href: "/about"}
    ];

    return (
        <header className="relative items-center flex justify-between px-100 py-2">
            <a href="/public" className="flex items-center space-x-2">
                <Image
                    src="/LogoBlack.svg"
                    alt={`${WEBSITE_NAME}DealsByPhil logo (lightmode)`}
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
    );
}