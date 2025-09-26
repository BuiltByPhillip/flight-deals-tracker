// app/RootClientLayout.tsx
"use client";

import { useIsMobile } from "~/app/hooks/useIsMobile";
import { HeaderDesktop } from "~/app/components/ui/feature/header/header-desktop";
import { HeaderMobile } from "~/app/components/ui/feature/header/header-mobile"; // example

export function RootClientLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <div className="block md:hidden">
                <HeaderMobile/>
            </div>
            <div className="hidden md:block">
                <HeaderDesktop/>
            </div>

            <div className="pt-10 md:pt-8">
                {children}
            </div>
        </>
    );
}
