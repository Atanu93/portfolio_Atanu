import { useEffect, useState } from "react";

export function useActiveSection(sections, headerRef) {
    const [activeSection, setActiveSection] = useState(
        sections[0]?.id ?? ""
    );

    useEffect(() => {
        let frameId = null;

        const updateActiveSection = () => {
            frameId = null;

            const elements = sections
                .map(({ id }) => document.getElementById(id))
                .filter(Boolean);

            if (elements.length === 0) {
                return;
            }

            const headerHeight =
                headerRef.current?.getBoundingClientRect().height ?? 76;

            const offset = headerHeight + 32;

            let currentSection = elements[0].id;

            // Determine which section has reached the navbar.
            for (const element of elements) {
                const { top } = element.getBoundingClientRect();

                if (top <= offset) {
                    currentSection = element.id;
                } else {
                    break;
                }
            }

            // Ensure the final section becomes active at page bottom.
            const pageHeight = document.documentElement.scrollHeight;

            const isScrollable =
                pageHeight > window.innerHeight + 2;

            const isAtBottom =
                window.scrollY + window.innerHeight >= pageHeight - 2;

            if (isScrollable && isAtBottom) {
                currentSection = elements[elements.length - 1].id;
            }

            setActiveSection((previous) =>
                previous === currentSection
                    ? previous
                    : currentSection
            );
        };

        const scheduleUpdate = () => {
            if (frameId !== null) {
                return;
            }

            frameId = window.requestAnimationFrame(
                updateActiveSection
            );
        };

        // Calculate the initial active section.
        scheduleUpdate();

        window.addEventListener("scroll", scheduleUpdate, {
            passive: true,
        });

        window.addEventListener("resize", scheduleUpdate);
        window.addEventListener("hashchange", scheduleUpdate);
        window.addEventListener("load", scheduleUpdate);

        // Recalculate when content height changes.
        const resizeObserver =
            typeof ResizeObserver !== "undefined"
                ? new ResizeObserver(scheduleUpdate)
                : null;

        resizeObserver?.observe(document.body);

        // Remove listeners when the component unmounts.
        return () => {
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
            window.removeEventListener("hashchange", scheduleUpdate);
            window.removeEventListener("load", scheduleUpdate);

            resizeObserver?.disconnect();

            if (frameId !== null) {
                window.cancelAnimationFrame(frameId);
            }
        };
    }, [sections, headerRef]);

    return activeSection;
}
