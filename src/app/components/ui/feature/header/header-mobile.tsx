import {SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser} from "@clerk/nextjs";
import {WEBSITE_NAME} from "~/lib/constants";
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
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isManualNavigation, setIsManualNavigation] = useState(false);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    const navItems = [
        { label: "Home", href: "#home" },
        { label: "Flight Trackers", href: "#flight-trackers"},
        { label: "How it Works", href: "#how-it-works"},
    ];

    useEffect(() => {
        let ticking = false;
        let manualTimeoutId: NodeJS.Timeout | null = null;

        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const currentScrollY = window.scrollY;
                    const sections = ["home", "flight-trackers", "how-it-works"];
                    const viewportMiddle = window.innerHeight / 2;

                    // Header visibility logic
                    if (currentScrollY < 100) {
                        // Always show header when near the top
                        setIsVisible(true);
                    } else if (currentScrollY > lastScrollY && currentScrollY > 150) {
                        // Only hide when scrolling down AND past 150px
                        setIsVisible(false);
                    } else if (currentScrollY < lastScrollY) {
                        // Show when scrolling up
                        setIsVisible(true);
                    }
                    setLastScrollY(currentScrollY);

                    // Active section detection - skip during manual navigation
                    if (!isManualNavigation) {
                        for (const section of sections) {
                            const element = document.getElementById(section);
                            if (element) {
                                const offsetTop = element.offsetTop;
                                const offsetBottom = offsetTop + element.offsetHeight;

                                const sectionMiddleInView = (currentScrollY + viewportMiddle) >= offsetTop &&
                                                          (currentScrollY + viewportMiddle) < offsetBottom;

                                if (sectionMiddleInView) {
                                    setActiveSection(section);
                                    break;
                                }
                            }
                        }
                    }

                    ticking = false;
                });
                ticking = true;
            }
        };

        // Function to safely reset manual navigation
        const resetManualNavigation = () => {
            if (manualTimeoutId) {
                clearTimeout(manualTimeoutId);
            }
            manualTimeoutId = setTimeout(() => {
                setIsManualNavigation(false);
                manualTimeoutId = null;
            }, 2000);
        };

        // Reset scroll position on mount
        window.scrollTo(0, 0);

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        // Expose reset function for click handlers
        (window as any).resetManualNavigation = resetManualNavigation;

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (manualTimeoutId) {
                clearTimeout(manualTimeoutId);
            }
            delete (window as any).resetManualNavigation;
        };
    }, [lastScrollY, isManualNavigation]);

    return (
        <motion.header
            className="w-full px-4 py-3 sm:px-6 sm:py-4 fixed top-0 left-0 right-0 z-50"
            initial={{ y: 0 }}
            animate={{ y: isVisible ? 0 : -100 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
        >
            <div className="flex items-center justify-between w-full rounded-2xl px-2 py-2 sm:py-3 sm:px-3 backdrop-blur-md bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 shadow-lg">
                <a href="/public" className="flex items-center pl-3">
                    <span className="font-geist font-medium text-base uppercase">{WEBSITE_NAME}</span>
                </a>
                <div>
                    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="!bg-transparent hover:!bg-transparent !border-none !shadow-none !outline-none focus:!outline-none focus-visible:!ring-0 focus-visible:!border-transparent [&>svg]:!w-6 [&>svg]:!h-6"
                            >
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
                                            // If it's an anchor link (starts with #), handle smooth scroll
                                            if (item.href.startsWith('#')) {
                                                const elementId = item.href.substring(1);
                                                const isActive = activeSection === elementId;

                                                return (
                                                    <button
                                                        key={item.href}
                                                        onClick={() => {
                                                            // Close the sheet first
                                                            setIsSheetOpen(false);

                                                            // Enable manual navigation protection
                                                            setIsManualNavigation(true);
                                                            setActiveSection(elementId);

                                                            // Scroll to element
                                                            scrollToElement(elementId);

                                                            // Reset manual navigation after scroll completes
                                                            if ((window as any).resetManualNavigation) {
                                                                (window as any).resetManualNavigation();
                                                            }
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
        </motion.header>
    );
}