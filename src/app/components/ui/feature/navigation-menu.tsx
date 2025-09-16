"use client"

import Link from "next/link";
import {Button} from "~/app/components/ui/core/button";

type NavigationItem = {
    label: string;
    href: string;
    requiresAuth?: boolean;
}

type NavigationMenuProps = {
    items: NavigationItem[];
    isLoggedIn: boolean;
}

const smoothScrollTo = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
};

export function NavigationMenu({ items, isLoggedIn}: NavigationMenuProps) {
    return (
        <nav>
            {items.map((item) => {
                if (item.requiresAuth && !isLoggedIn) return null;

                // If it's an anchor link (starts with #), handle smooth scroll
                if (item.href.startsWith('#')) {
                    const elementId = item.href.substring(1);
                    return (
                        <Button
                            key={item.href}
                            variant="navMenu"
                            onClick={() => smoothScrollTo(elementId)}
                        >
                            {item.label}
                        </Button>
                    );
                }

                // Otherwise, use Next.js Link for regular navigation
                return (
                    <Button key={item.href} variant="navMenu" asChild>
                        <Link href={item.href}>
                            {item.label}
                        </Link>
                    </Button>
                );
            })}
        </nav>
    )
}


























