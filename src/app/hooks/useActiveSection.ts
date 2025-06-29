// hooks/useActiveSection.ts
import { useState, useCallback } from "react";

export function useActiveSection() {
    const [activeSection, setActiveSection] = useState<string | null>(null);

    const toggleSection = useCallback((section: string) => {
        setActiveSection((prev) => (prev === section ? null : section));
    }, []);

    const clearSection = useCallback(() => {
        setActiveSection(null);
    }, []);

    return {
        activeSection,
        setActiveSection,
        toggleSection,
        clearSection,
    };
}
