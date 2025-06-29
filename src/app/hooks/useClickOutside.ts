import { useEffect } from "react";

type UseClickOutsideOptions = {
    ref: React.RefObject<HTMLElement | null>;
    ignoreSelectors?: string[];
    onClickOutside: () => void;
};

export function useClickOutside({
                                    ref,
                                    ignoreSelectors = [],
                                    onClickOutside,
                                }: UseClickOutsideOptions) {
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;

            const clickedInsideIgnoredElement = ignoreSelectors.some((selector) =>
                target.closest(selector)
            );

            if (
                ref.current &&
                !ref.current.contains(target) &&
                !clickedInsideIgnoredElement
            ) {
                onClickOutside();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [ref, ignoreSelectors, onClickOutside]);
}
