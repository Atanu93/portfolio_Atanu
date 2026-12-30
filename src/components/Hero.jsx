import {
    ArrowRight,
    ArrowUpRight,
    Download,
    Mail,
    MapPin,
    Code2,
    Briefcase,
    GraduationCap,
    Globe,
} from "lucide-react";

import { profile } from "../data/profile";

const statIcons = {
    projects: Code2,
    internship: Briefcase,
    cgpa: GraduationCap,
    deployed: Globe,
};

function Hero() {
    const [firstName, ...remainingNames] =
        profile.name.split(" ");

    return (
        <section
            id="home"
            tabIndex={-1}
            aria-labelledby="hero-heading"
            className="
        hero-background
        flex items-center
        lg:min-h-[calc(100svh-var(--header-height))]
      "
        >
            <div
                className="
          section-container section-shell
          grid items-center gap-12
          lg:grid-cols-[1.3fr_1fr]
          lg:gap-16
        "
            >

                {/* Professional Introduction */}

                <div className="min-w-0 motion-enter">

                    {/* Availability */}

                    {profile.availability.openToWork && (
                        <div className="availability-badge">
                            <span
                                className="status-dot"
                                aria-hidden="true"
                            />

                            {profile.availability.status}
                            {" · Open to Relocate"}
                        </div>
                    )}

                    {/* Candidate Name */}

                    <div className="mt-8">
                        <p className="mb-3 text-base font-medium text-muted">
                            Hello, I'm
                        </p>

                        <h1
                            id="hero-heading"
                            className="
                font-display text-5xl
                font-bold tracking-tight
                sm:text-6xl xl:text-7xl
              "
                        >
                            {firstName}{" "}

                            <span className="gradient-text">
                                {remainingNames.join(" ")}
                            </span>
                        </h1>
                    </div>

                    {/* Professional Role */}

                    <div className="mt-5">
                        <p
                            className="
                font-display text-2xl
                font-semibold text-foreground
                sm:text-3xl
              "
                        >
                            {profile.role}
                        </p>

                        <p className="mt-2 text-lg font-medium text-primary-soft">
                            {profile.specialization}
                        </p>
                    </div>

                    {/* Professional Summary */}

                    <p
                        className="
              mt-6 max-w-xl text-base
              leading-relaxed text-muted
              sm:text-lg
            "
                    >
                        {profile.headline}
                    </p>

                    {/* Location */}

                    <div className="mt-5 flex items-start gap-2 text-sm text-muted">
                        <MapPin
                            size={17}
                            className="mt-0.5 shrink-0 text-primary-soft"
                            aria-hidden="true"
                        />

                        <span>{profile.location}</span>
                    </div>

                    {/* Primary Call to Action */}

                    <div
                        className="
              mt-8 flex flex-col gap-3
              sm:flex-row sm:flex-wrap
            "
                    >
                        <a
                            href="#projects"
                            className="
                button-base button-primary
                w-full sm:w-auto
              "
                        >
                            View Projects

                            <ArrowRight size={18} aria-hidden="true" />
                        </a>

                        <a
                            href={profile.resume.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                button-base button-secondary
                w-full sm:w-auto
              "
                        >
                            <Download size={18} aria-hidden="true" />

                            Download Resume
                        </a>

                        <a
                            href="#contact"
                            className="
                button-base button-secondary
                w-full sm:w-auto
              "
                        >
                            <Mail size={18} aria-hidden="true" />

                            Contact Me
                        </a>
                    </div>

                    {/* Professional Social Links */}

                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <a
                            href={profile.contact.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                inline-flex items-center gap-1.5
                text-sm font-medium text-muted
                transition-colors
                hover:text-primary-soft
              "
                        >
                            GitHub

                            <ArrowUpRight
                                size={15}
                                aria-hidden="true"
                            />
                        </a>

                        <a
                            href={profile.contact.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                inline-flex items-center gap-1.5
                text-sm font-medium text-muted
                transition-colors
                hover:text-primary-soft
              "
                        >
                            LinkedIn

                            <ArrowUpRight
                                size={15}
                                aria-hidden="true"
                            />
                        </a>
                    </div>
                </div>

                {/* Professional Statistics */}

                <div className="min-w-0 motion-enter">
                    <div
                        className="
              surface-card
              relative overflow-hidden
              p-4 sm:p-6 lg:p-7
            "
                    >

                        {/* Decorative Background Glow */}

                        <div
                            aria-hidden="true"
                            className="
                pointer-events-none
                absolute -right-20 -top-20
                h-60 w-60 rounded-full
                bg-primary/10 blur-3xl
              "
                        />

                        <div className="relative">
                            <h2 className="font-display text-xl font-semibold text-foreground">
                                At a glance
                            </h2>

                            <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
                                {profile.stats.map((stat) => {
                                    const StatIcon = statIcons[stat.id] ?? Code2;

                                    return (
                                        <li
                                            key={stat.id}
                                            className="
                    min-w-0 rounded-xl
                    border border-border
                    bg-background/55
                    p-4 sm:p-5
                "
                                        >
                                            <div
                                                className="
                        mb-4 flex h-10 w-10
                        items-center justify-center
                        rounded-lg bg-primary/10
                        text-primary-soft
                    "
                                            >
                                                <StatIcon
                                                    size={20}
                                                    aria-hidden="true"
                                                />
                                            </div>

                                            <p
                                                className="
                        font-mono text-2xl
                        font-bold text-foreground
                        sm:text-3xl
                    "
                                            >
                                                {stat.value}
                                            </p>

                                            <p
                                                className="
                        mt-2 text-xs leading-relaxed
                        text-muted sm:text-sm
                    "
                                            >
                                                {stat.label}
                                            </p>
                                        </li>
                                    );
                                })}
                            </ul>


                            {/* Relocation Information */}

                            <div
                                className="
                  mt-5 flex items-start gap-3
                  rounded-xl border border-success/15
                  bg-success/5 p-4
                "
                            >
                                <span className="status-dot mt-1.5" />

                                <div>
                                    <p className="text-sm font-medium text-success">
                                        Available for full-time opportunities
                                    </p>

                                    <p className="mt-1 text-xs leading-relaxed text-muted">
                                        {profile.relocation}
                                        {" · "}
                                        {profile.availability.noticePeriod} notice period
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Hero;
