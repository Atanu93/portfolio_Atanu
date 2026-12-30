import {
    ArrowRight,
    Check,
    Briefcase,
} from "lucide-react";

import {
    profile,
    additionalInfo,
} from "../data/profile";

function About() {
    return (
        <section
            id="about"
            tabIndex={-1}
            aria-labelledby="about-heading"
            className="
        section-shell
        border-t border-border
        bg-surface/20
      "
        >
            <div className="section-container">

                {/* Section Heading */}

                <div className="mb-10 lg:mb-12">
                    <h2
                        id="about-heading"
                        className="section-heading"
                    >
                        About{" "}

                        <span className="gradient-text">
                            Me
                        </span>
                    </h2>
                </div>

                <div
                    className="
            grid items-start gap-10
            lg:grid-cols-[1.3fr_1fr]
            lg:gap-16
          "
                >

                    {/* Professional Introduction */}

                    <div className="min-w-0">

                        <h3
                            className="
                font-display text-2xl
                font-semibold leading-snug
                text-foreground
                sm:text-3xl
              "
                        >
                            Full-stack developer with a{" "}

                            <span className="text-primary-soft">
                                practical engineering mindset.
                            </span>
                        </h3>

                        {/* Centralized About Content */}

                        <div
                            className="
                mt-6 space-y-5
                text-base leading-[1.85]
                text-muted
              "
                        >
                            {profile.about.map((paragraph) => (
                                <p key={paragraph}>
                                    {paragraph}
                                </p>
                            ))}
                        </div>

                        {/* Experience Navigation */}

                        <a
                            href="#experience"
                            className="
                mt-7 inline-flex items-center gap-2
                text-sm font-semibold
                text-primary-soft
                transition-colors
                hover:text-foreground
              "
                        >
                            View my professional experience

                            <ArrowRight
                                size={17}
                                aria-hidden="true"
                            />
                        </a>
                    </div>

                    {/* Professional Qualities & Career Goals */}

                    <aside className="surface-card min-w-0 p-5 sm:p-7">

                        {/* Professional Qualities */}

                        <h3
                            className="
                font-display text-xl
                font-semibold text-foreground
              "
                        >
                            How I work
                        </h3>

                        <ul className="mt-5 space-y-4">
                            {additionalInfo.qualities.map((quality) => (
                                <li
                                    key={quality}
                                    className="
                    flex items-center gap-3
                    text-sm font-medium text-subtle
                  "
                                >
                                    <span
                                        className="
                      flex h-7 w-7 shrink-0
                      items-center justify-center
                      rounded-lg
                      bg-success/10 text-success
                    "
                                    >
                                        <Check
                                            size={16}
                                            aria-hidden="true"
                                        />
                                    </span>

                                    {quality}
                                </li>
                            ))}
                        </ul>

                        {/* Preferred Job Roles */}

                        <div className="mt-7 border-t border-border pt-6">
                            <div className="flex items-center gap-2">
                                <Briefcase
                                    size={19}
                                    className="text-primary-soft"
                                    aria-hidden="true"
                                />

                                <h3
                                    className="
                    font-display text-lg
                    font-semibold text-foreground
                  "
                                >
                                    Roles I'm targeting
                                </h3>
                            </div>

                            <ul className="mt-4 flex flex-wrap gap-2">
                                {profile.availability.roles.map((role) => (
                                    <li
                                        key={role}
                                        className="tech-pill"
                                    >
                                        {role}
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </aside>

                </div>

            </div>
        </section>
    );
}

export default About;
