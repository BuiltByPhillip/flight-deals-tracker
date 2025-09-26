"use client"

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { scrollToElement } from "~/app/components/LenisProvider";

type NavigationItem = {
    label: string;
    href: string;
    requiresAuth?: boolean;
}

type NavigationMenuProps = {
    items: NavigationItem[];
    isLoggedIn: boolean;
}

export function NavigationMenu({ items, isLoggedIn}: NavigationMenuProps) {
    const [activeSection, setActiveSection] = useState<string>("home");
    const [isManualNavigation, setIsManualNavigation] = useState(false);

    useEffect(() => {
        let ticking = false;
        let manualTimeoutId: NodeJS.Timeout | null = null;

        const handleScroll = () => {
            // Skip scroll detection during manual navigation to prevent flickering
            if (isManualNavigation) return;

            if (!ticking) {
                requestAnimationFrame(() => {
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

            // Use a fixed 3-second timeout - long enough for any scroll to complete
            manualTimeoutId = setTimeout(() => {
                setIsManualNavigation(false);
                manualTimeoutId = null;
            }, 3000);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Check initial position

        // Expose reset function for click handlers
        (window as any).resetManualNavigation = resetManualNavigation;

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (manualTimeoutId) {
                clearTimeout(manualTimeoutId);
            }
            delete (window as any).resetManualNavigation;
        };
    }, [isManualNavigation]);

    return (
        <nav className="flex gap-8">
            {items.map((item) => {
                if (item.requiresAuth && !isLoggedIn) return null;

                // If it's an anchor link (starts with #), handle smooth scroll
                if (item.href.startsWith('#')) {
                    const elementId = item.href.substring(1);
                    const isActive = activeSection === elementId;

                    return (
                        <button
                            key={item.href}
                            onClick={() => {
                                setIsManualNavigation(true);
                                setActiveSection(elementId);

                                // Call reset function BEFORE scrolling to ensure protection is active
                                if ((window as any).resetManualNavigation) {
                                    (window as any).resetManualNavigation();
                                }

                                scrollToElement(elementId);
                            }}
                            className={`relative text-sm leading-6 no-underline transition-colors duration-200 ${
                                isActive ? "font-semibold text-white" : "text-card-foreground/70 hover:text-white"
                            }`}
                        >
                            {item.label}
                            {isActive && (
                                <motion.div className="absolute -bottom-[1px] left-0 right-0 h-[1px]">
                                    <svg width="37" height="8" viewBox="0 0 37 8" fill="none" className="w-full h-2">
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
                        </button>
                    );
                }

                // Otherwise, use Next.js Link for regular navigation
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="text-sm leading-6 no-underline text-card-foreground/70 hover:text-white transition-colors duration-200"
                    >
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    )
}


























