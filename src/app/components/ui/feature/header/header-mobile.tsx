import {SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser} from "@clerk/nextjs";
import Image from "next/image";
import {WEBSITE_NAME} from "~/lib/constants";
import {TextScramble} from "~/app/components/ui/effects/text-scramble";
import {NavigationMenu} from "~/app/components/ui/feature/navigation-menu";
import {Button} from "~/app/components/ui/core/button";
import { Menu } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
    DropdownMenuTrigger
} from "~/app/components/ui/core/dropdown-menu";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger
} from "~/app/components/ui/core/sheet";
import { DialogTitle } from "../../core/dialog";


export function HeaderMobile() {
    const { isSignedIn } = useUser()

    const navItems = [
        { label: "Home", href: "/" },
        { label: "Flight Alerts", href: "/alerts", requiresAuth: true},
        { label: "About", href: "/about"}
    ];

    return (
        <header className="w-full px-4 py-3 sm:px-6 sm:py-4">
            <div className="flex items-center justify-between bg-card w-full rounded-2xl px-2 py-2 sm:py-3 sm:px-3">
                <a href="/public" className="flex items-center gap-2">
                    <Image
                        src="/LogoBlack.svg"
                        alt={`${WEBSITE_NAME} logo (lightmode)`}
                        width={30}
                        height={30}
                        className="block dark:hidden"
                    />
                    <Image
                        src="/LogoWhite.svg"
                        alt={`${WEBSITE_NAME} logo (darkmode)`}
                        width={30}
                        height={30}
                        className="hidden dark:block"
                    />
                    <TextScramble className="font-geist font-medium text-base uppercase">{WEBSITE_NAME}</TextScramble>
                </a>
                <div>
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="icon" className="bg-card [&>svg]:!w-6 [&>svg]:!h-6">
                                <Menu className="text-foreground" size={50}/>
                            </Button>
                        </SheetTrigger>
                        <SheetContent className="w-[400px] sm:w-[540px]">
                            <DialogTitle title={WEBSITE_NAME}></DialogTitle>
                            <SheetHeader>
                                <div className="grid grid-cols-1 gap-4 px-7">
                                    <SignedOut>
                                        <SignInButton mode="modal">
                                            <Button
                                                variant="outline"
                                                className="col-span-1 rounded-full py-5"
                                            >
                                                Login
                                            </Button>
                                        </SignInButton>
                                        <SignUpButton mode="modal">
                                            <Button
                                                variant="default"
                                                className="col-span-1 rounded-full py-5"
                                            >
                                                Create login
                                            </Button>
                                        </SignUpButton>
                                    </SignedOut>
                                    <SignedIn>
                                        <UserButton/>
                                    </SignedIn>
                                </div>
                            </SheetHeader>
                        </SheetContent>
                    </Sheet>
                </div>

            </div>
        </header>
    );
}