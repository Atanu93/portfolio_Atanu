import { useEffect, useRef, useState } from "react";

import {
    Download,
    Menu,
    X,
} from "lucide-react";

import { navigation, profile } from "../data/profile";

import { useActiveSection } from "../hooks/useActiveSection";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const headerRef = useRef(null);

    const menuButtonRef = useRef(null);

    const activeSection = useActiveSection(
        navigation,
        headerRef
    );

    const closeMenu = () => {
        setMenuOpen(false);
    };

    // Mobile menu keyboard and outside-click handling.
    useEffect(() => {
        if (!menuOpen) {
            return;
        }

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);

                menuButtonRef.current?.focus();
            }
        };

        const handleOutsideClick = (event) => {
            if (!headerRef.current?.contains(event.target)) {
                setMenuOpen(false);
            }
        };

        // Close mobile menu when switching to desktop.
        const desktopMedia = window.matchMedia(
            "(min-width: 64rem)"
        );

        const handleDesktopChange = (event) => {
            if (event.matches) {
                setMenuOpen(false);
            }
        };

        document.addEventListener("keydown", handleEscape);

        document.addEventListener(
            "pointerdown",
            handleOutsideClick
        );

        document.addEventListener(
            "focusin",
            handleOutsideClick
        );

        desktopMedia.addEventListener(
            "change",
            handleDesktopChange
        );

        return () => {
            document.removeEventListener(
                "keydown",
                handleEscape
            );

            document.removeEventListener(
                "pointerdown",
                handleOutsideClick
            );

            document.removeEventListener(
                "focusin",
                handleOutsideClick
            );

            desktopMedia.removeEventListener(
                "change",
                handleDesktopChange
            );
        };
    }, [menuOpen]);

    return (
        <header
            ref={headerRef}
            className="
        sticky top-0 z-50
        border-b border-border/70
        bg-background/80
        backdrop-blur-xl
      "
        >
            <div
                className="
          section-container
          flex h-(--header-height)
          items-center justify-between gap-4
        "
            >

                {/* Brand */}

                <a
                    href="#home"
                    onClick={closeMenu}
                    aria-label={`${profile.name} — Home`}
                    className="flex shrink-0 items-center gap-3"
                >
                    <span
                        className="
              flex h-10 w-10
              items-center justify-center
              rounded-xl
              bg-primary-dark
              font-display font-bold text-white
              shadow-glow
            "
                        aria-hidden="true"
                    >
                        AM
                    </span>

                    <span
                        className="
              font-display text-lg
              font-bold tracking-tight
              text-foreground
            "
                    >
                        {profile.name}
                    </span>
                </a>

                {/* Desktop Navigation */}

                <nav
                    aria-label="Primary navigation"
                    className="hidden lg:block"
                >
                    <ul className="flex items-center gap-1">
                        {navigation.map((item) => {
                            const isActive =
                                activeSection === item.id;

                            return (
                                <li key={item.id}>
                                    <a
                                        href={item.href}
                                        aria-current={
                                            isActive
                                                ? "location"
                                                : undefined
                                        }
                                        className={`
                      relative inline-flex
                      rounded-lg px-3 py-2
                      text-sm font-medium
                      transition-colors duration-200

                      ${isActive
                                                ? "bg-primary/10 text-primary-soft"
                                                : "text-muted hover:bg-white/5 hover:text-foreground"
                                            }
                    `}
                                    >
                                        {item.label}

                                        {isActive && (
                                            <span
                                                aria-hidden="true"
                                                className="
                          absolute inset-x-3 bottom-0
                          h-0.5 rounded-full
                          bg-primary
                        "
                                            />
                                        )}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Desktop Resume Button */}

                <a
                    href={profile.resume.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download my resume"
                    className="
            button-base button-secondary
            hidden shrink-0 lg:inline-flex
          "
                >
                    <Download size={17} aria-hidden="true" />

                    Resume
                </a>

                {/* Mobile Menu Toggle */}

                <button
                    ref={menuButtonRef}
                    type="button"
                    aria-label={
                        menuOpen
                            ? "Close navigation menu"
                            : "Open navigation menu"
                    }
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen((previous) => !previous)}
                    className="
            inline-flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl border border-border
            bg-surface/60 text-foreground
            transition-colors
            hover:border-primary/50
            hover:text-primary-soft
            lg:hidden
          "
                >
                    {menuOpen ? (
                        <X size={23} aria-hidden="true" />
                    ) : (
                        <Menu size={23} aria-hidden="true" />
                    )}
                </button>
            </div>

            {/* Mobile Navigation Drawer */}

            <nav
                id="mobile-navigation"
                aria-label="Mobile navigation"
                hidden={!menuOpen}
                className="
          absolute inset-x-0 top-full
          max-h-[calc(100dvh-var(--header-height))]
          overflow-y-auto
          border-b border-border
          bg-background/95
          shadow-card backdrop-blur-xl
          lg:hidden
        "
            >
                <div className="section-container py-4">
                    <ul className="flex flex-col gap-1">
                        {navigation.map((item) => {
                            const isActive =
                                activeSection === item.id;

                            return (
                                <li key={item.id}>
                                    <a
                                        href={item.href}
                                        onClick={closeMenu}
                                        aria-current={
                                            isActive
                                                ? "location"
                                                : undefined
                                        }
                                        className={`
                      flex items-center justify-between
                      rounded-xl px-4 py-3
                      text-sm font-medium
                      transition-colors

                      ${isActive
                                                ? "bg-primary/10 text-primary-soft"
                                                : "text-muted hover:bg-white/5 hover:text-foreground"
                                            }
                    `}
                                    >
                                        {item.label}

                                        {isActive && (
                                            <span
                                                aria-hidden="true"
                                                className="
                          h-2 w-2
                          rounded-full bg-primary
                        "
                                            />
                                        )}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="mt-4 border-t border-border pt-4">
                        <a
                            href={profile.resume.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeMenu}
                            className="
                button-base button-primary
                w-full
              "
                        >
                            <Download size={18} aria-hidden="true" />

                            Download Resume
                        </a>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
