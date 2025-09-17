import {SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser} from "@clerk/nextjs";
import Image from "next/image";
import {WEBSITE_NAME} from "~/lib/constants";
import {TextScramble} from "~/app/components/ui/effects/text-scramble";
import {Button} from "~/app/components/ui/core/button";
import { Menu } from 'lucide-react';
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { scrollToElement } from "~/app/components/LenisProvider";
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
    const { isSignedIn } = useUser();
    const [activeSection, setActiveSection] = useState<string>("home");

    const navItems = [
        { label: "Home", href: "#home" },
        { label: "Flight Trackers", href: "#flight-trackers"},
        { label: "How it Works", href: "#how-it-works"},
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = ["home", "flight-trackers", "how-it-works"];
            const scrollPosition = window.scrollY;
            const viewportMiddle = window.innerHeight / 2;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetBottom = offsetTop + element.offsetHeight;

                    // Check if the middle of the viewport is within this section
                    const sectionMiddleInView = (scrollPosition + viewportMiddle) >= offsetTop &&
                                              (scrollPosition + viewportMiddle) < offsetBottom;

                    if (sectionMiddleInView) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check initial position

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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
                                <div className="flex flex-col gap-6 px-7">
                                    {/* Navigation Menu */}
                                    <nav className="flex flex-col gap-6">
                                        {navItems.map((item) => {
                                            if (item.requiresAuth && !isSignedIn) return null;

                                            // If it's an anchor link (starts with #), handle smooth scroll
                                            if (item.href.startsWith('#')) {
                                                const elementId = item.href.substring(1);
                                                const isActive = activeSection === elementId;

                                                return (
                                                    <button
                                                        key={item.href}
                                                        onClick={() => {
                                                            scrollToElement(elementId);
                                                            setActiveSection(elementId);
                                                        }}
                                                        className={`relative text-left text-lg leading-6 no-underline transition-colors duration-200 ${
                                                            isActive ? "font-bold text-white" : "text-card-foreground/70 hover:text-white"
                                                        }`}
                                                    >
                                                        <span className="relative inline-block">
                                                            {item.label}
                                                            {isActive && (
                                                                <motion.div className="absolute -bottom-[2px] left-0 right-0 h-[2px]">
                                                                    <svg width="100%" height="10" viewBox="0 0 37 8" fill="none" className="w-full h-3">
                                                                        <motion.path
                                                                            d="M1 5.39971C7.48565 -1.08593 6.44837 -0.12827 8.33643 6.47992C8.34809 6.52075 11.6019 2.72875 12.3422 2.33912C13.8991 1.5197 16.6594 2.96924 18.3734 2.96924C21.665 2.96924 23.1972 1.69759 26.745 2.78921C29.7551 3.71539 32.6954 3.7794 35.8368 3.7794"
                                                                            stroke="white"
                                                                            strokeWidth="2"
                                                                            strokeLinecap="round"
                                                                            strokeLinejoin="round"
                                                                            initial={{
                                                                                strokeDasharray: 84.20591735839844,
                                                                                strokeDashoffset: 84.20591735839844,
                                                                            }}
                                                                            animate={{
                                                                                strokeDashoffset: 0,
                                                                            }}
                                                                            transition={{
                                                                                duration: 0.8,
                                                                                ease: "easeInOut"
                                                                            }}
                                                                        />
                                                                    </svg>
                                                                </motion.div>
                                                            )}
                                                        </span>
                                                    </button>
                                                );
                                            }

                                            // Otherwise, use regular link (shouldn't happen with current nav items)
                                            return null;
                                        })}
                                    </nav>

                                    {/* Auth Buttons */}
                                    <div className="flex flex-col gap-4">
                                        <SignedOut>
                                            <SignInButton mode="modal">
                                                <Button
                                                    variant="outline"
                                                    className="col-span-1 rounded-full py-5 bg-card border-border hover:bg-[var(--muted-searchbar)] transition-colors duration-300 ease-in-out"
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
                                </div>
                            </SheetHeader>
                        </SheetContent>
                    </Sheet>
                </div>

            </div>
        </header>
    );
}