"use client"

import { NavigationMenu } from "~/app/components/ui/feature/navigation-menu";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { Button } from "~/app/components/ui/core/button";
import { WEBSITE_NAME } from "~/lib/constants";

export function HeaderDesktop() {
    const { isSignedIn } = useUser();

    const navItems = [
        { label: "Home", href: "#home" },
        { label: "Flight Trackers", href: "#flight-trackers"},
        { label: "How it Works", href: "#how-it-works"},
    ];


    return (
        <header className="fixed top-0 w-full px-4 py-3 lg:px-8 xl:px-32 lg:py-4 z-[60] pointer-events-none">
            <div className="flex items-center justify-between w-full py-4 px-4">
                {/* Left: Website name (floating) */}
                <a href="/public" className="z-10 pointer-events-auto">
                    <span className="font-geist-mono font-extrabold text-2xl lg:text-3xl uppercase text-foreground tracking-wide" style={{ textShadow: '1px 1px 0 var(--background), -1px -1px 0 var(--background), 1px -1px 0 var(--background), -1px 1px 0 var(--background)' }}>
                        {WEBSITE_NAME}
                    </span>
                </a>

                {/* Center: Navigation menu with muted background */}
                <div className="absolute left-1/2 transform -translate-x-1/2 pointer-events-auto">
                    <div className="bg-card/50 backdrop-blur-md rounded-2xl px-6 py-3 shadow-lg border border-border/10">
                        <NavigationMenu items={navItems} isLoggedIn={isSignedIn || false}/>
                    </div>
                </div>

                {/* Right: Auth buttons (floating) */}
                <div className="flex gap-2 z-10 pointer-events-auto">
                    <SignedOut>
                        <SignInButton mode="modal">
                            <Button variant="outline" className="bg-card/50 border-border/50 hover:bg-[var(--muted-searchbar)] transition-colors duration-300 ease-in-out backdrop-blur-md">Login</Button>
                        </SignInButton>
                        <SignUpButton mode="modal">
                            <Button variant="default" className="border border-black bg-white/50 backdrop-blur-md">Create login</Button>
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