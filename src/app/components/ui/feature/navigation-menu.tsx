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

export function NavigationMenu({ items, isLoggedIn}: NavigationMenuProps) {
    return (
        <nav>
            {items.map((item) => {
                if (item.requiresAuth && !isLoggedIn) {
                    return null;
                }

                return (
                    <Button key={item.href} variant="navMenu">
                        <a href={item.href}>
                            {item.label}
                        </a>
                    </Button>
                );
            })}
        </nav>
    )
}


























