// app/RootClientLayout.tsx
"use client";

import { useIsMobile } from "~/app/hooks/useIsMobile";
import { HeaderDesktop } from "~/app/components/ui/feature/header/header-desktop";
import { HeaderMobile } from "~/app/components/ui/feature/header/header-mobile"; // example

export function RootClientLayout({ children }: { children: React.ReactNode }) {
    const isMobile = useIsMobile();

    return (
        <>
            {isMobile ? <HeaderMobile /> : <HeaderDesktop />}
            <div className={isMobile ? "pt-14" : ""}>
                {children}
            </div>
        </>
    );
}
