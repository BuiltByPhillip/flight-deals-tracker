"use client"

import Image from "next/image";
import { motion } from "motion/react";
import { NavigationMenu } from "~/app/components/ui/feature/navigation-menu";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { Button } from "~/app/components/ui/core/button";
import { TextScramble } from "~/app/components/ui/effects/text-scramble";
import { WEBSITE_NAME } from "~/lib/constants";
import { useScrollDirection } from "~/app/hooks/useScrollDirection";

export function HeaderDesktop() {
    const { isSignedIn } = useUser();
    const { isVisible } = useScrollDirection();

    const navItems = [
        { label: "Home", href: "#home" },
        { label: "Flight Trackers", href: "#flight-trackers"},
        { label: "How it Works", href: "#how-it-works"},
    ];

    return (
        <motion.header
            className="sticky top-0 w-full px-4 py-3 lg:px-32 lg:py-4 z-50"
            initial={{ y: 0 }}
            animate={{ y: isVisible ? 0 : -100 }}
            transition={{
                duration: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
        >
            <div className="flex items-center justify-between bg-card/95 backdrop-blur-md w-full rounded-2xl py-4 px-4 shadow-lg border border-border/20">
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
                    <TextScramble className="font-geist-mono font-extrabold text-xl uppercase">{WEBSITE_NAME}</TextScramble>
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
        </motion.header>
    );
}