import {SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser} from "@clerk/nextjs";
import Image from "next/image";
import {WEBSITE_NAME} from "~/lib/constants";
import {TextScramble} from "~/app/components/ui/effects/text-scramble";
import {NavigationMenu} from "~/app/components/ui/feature/navigation-menu";
import {Button} from "~/app/components/ui/core/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
    DropdownMenuTrigger
} from "~/app/components/ui/core/dropdown-menu";


export function HeaderMobile() {
    const { isSignedIn } = useUser()

    const navItems = [
        { label: "Home", href: "/" },
        { label: "Flight Alerts", href: "/alerts", requiresAuth: true},
        { label: "About", href: "/about"}
    ];

    return (
        <header className="relative items-center flex justify-between px-4 py-2">
            <div className="bg-card w-9/10 rounded-2xl">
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

                <DropdownMenu>
                    <DropdownMenuTrigger>Open</DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Profile</DropdownMenuItem>
                        <DropdownMenuItem>Billing</DropdownMenuItem>
                        <DropdownMenuItem>Team</DropdownMenuItem>
                        <DropdownMenuItem>Subscription</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <div className="absolute left-1/2 transform -translate-x-1/2">
                    <NavigationMenu items={navItems} isLoggedIn={isSignedIn || false}/>
                </div>

                <div className="flex space-x-4">
                    <SignedOut>
                        <SignInButton mode="modal">
                            <Button variant="default">Login</Button>
                        </SignInButton>
                        <SignUpButton mode="modal">
                            <Button variant="outline">Create login</Button>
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