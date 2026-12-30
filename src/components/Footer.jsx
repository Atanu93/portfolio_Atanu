import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";

const currentYear = new Date().getFullYear();

function Footer() {
    return (
        <footer className="border-t border-border bg-background">
            <div className="section-container py-8">

                <div
                    className="
            flex flex-col items-center gap-5
            sm:flex-row sm:justify-between
          "
                >

                    {/* Portfolio Identity */}

                    <a
                        href="#home"
                        aria-label={`${profile.name} — Home`}
                        className="flex items-center gap-3"
                    >
                        <span
                            aria-hidden="true"
                            className="
                flex h-10 w-10
                items-center justify-center
                rounded-lg bg-primary-dark
                font-display font-bold text-white
              "
                        >
                            AM
                        </span>

                        <div>
                            <p className="font-display font-semibold text-foreground">
                                {profile.name}
                            </p>

                            <p className="text-xs text-muted">
                                {profile.role}
                            </p>
                        </div>
                    </a>

                    {/* Back to Top */}

                    <a
                        href="#home"
                        aria-label="Back to top"
                        className="
              button-base button-secondary
            "
                    >
                        <ArrowUp
                            size={17}
                            aria-hidden="true"
                        />

                        Back to top
                    </a>
                </div>

                {/* Copyright Information */}

                <div
                    className="
            mt-6 flex flex-col items-center
            gap-2 border-t border-border pt-6
            text-center text-xs text-muted
            md:flex-row md:justify-between
          "
                >
                    <p>
                        © {currentYear} {profile.name}.
                        {" "}All rights reserved.
                    </p>

                    <p>
                        Built with React, Vite & Tailwind CSS.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
