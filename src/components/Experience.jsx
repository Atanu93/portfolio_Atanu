import {
    Briefcase,
    CalendarDays,
    MapPin,
    Check,
} from "lucide-react";

import { experiences } from "../data/profile";

function Experience() {
    return (
        <section
            id="experience"
            tabIndex={-1}
            aria-labelledby="experience-heading"
            className="section-shell border-t border-border"
        >
            <div className="section-container">

                {/* Section Heading */}

                <div className="mb-10 lg:mb-12">
                    <h2
                        id="experience-heading"
                        className="section-heading"
                    >
                        Professional{" "}

                        <span className="gradient-text">
                            Experience
                        </span>
                    </h2>
                </div>

                {/* Experience Cards */}

                <div className="space-y-6">
                    {experiences.map((experience) => (
                        <article
                            key={experience.id}
                            aria-labelledby={`experience-${experience.id}`}
                            className="
                surface-card relative overflow-hidden
                p-5 sm:p-7 lg:p-8
              "
                        >

                            {/* Decorative Glow */}

                            <div
                                aria-hidden="true"
                                className="
                  pointer-events-none absolute
                  -right-24 -top-24 h-72 w-72
                  rounded-full bg-primary/5 blur-3xl
                "
                            />

                            <div
                                className="
                  relative grid gap-8
                  lg:grid-cols-[260px_minmax(0,1fr)]
                  lg:gap-12
                "
                            >

                                {/* Company & Internship Details */}

                                <div className="min-w-0">

                                    <div
                                        className="
                      mb-5 flex h-14 w-14
                      items-center justify-center
                      rounded-xl border border-primary/20
                      bg-primary/10 text-primary-soft
                    "
                                    >
                                        <Briefcase
                                            size={26}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <h3
                                        id={`experience-${experience.id}`}
                                        className="
                      font-display text-xl
                      font-semibold leading-snug
                      text-foreground sm:text-2xl
                    "
                                    >
                                        {experience.title}
                                    </h3>

                                    <p
                                        className="
                      mt-3 font-display text-lg
                      font-medium text-primary-soft
                    "
                                    >
                                        {experience.company}
                                    </p>

                                    {/* Internship Metadata */}

                                    <div className="mt-5 space-y-3">
                                        <p
                                            className="
                        flex items-start gap-2.5
                        text-sm text-muted
                      "
                                        >
                                            <CalendarDays
                                                size={17}
                                                className="mt-0.5 shrink-0"
                                                aria-hidden="true"
                                            />

                                            {experience.duration}
                                        </p>

                                        <p
                                            className="
                        flex items-center gap-2.5
                        text-sm text-muted
                      "
                                        >
                                            <MapPin
                                                size={17}
                                                className="shrink-0"
                                                aria-hidden="true"
                                            />

                                            {experience.location}
                                        </p>
                                    </div>

                                    {/* Completed Status */}

                                    <div
                                        className="
                      mt-5 inline-flex items-center
                      gap-2 rounded-full
                      border border-success/20
                      bg-success/10 px-3 py-1.5
                      text-xs font-medium text-success
                    "
                                    >
                                        <Check
                                            size={14}
                                            aria-hidden="true"
                                        />

                                        {experience.status}
                                    </div>
                                </div>

                                {/* Professional Progression */}

                                <div
                                    className="
                    min-w-0 border-t border-border pt-7
                    lg:border-l lg:border-t-0
                    lg:pl-10 lg:pt-0
                  "
                                >
                                    <h4
                                        className="
                      font-display text-lg
                      font-semibold text-foreground
                    "
                                    >
                                        Internship progression
                                    </h4>


                                    <ol
                                        className="
        relative mt-6 ml-1.5
        space-y-7
        border-l border-primary/20
    "
                                    >
                                        {experience.highlights.map((highlight) => (
                                            <li
                                                key={highlight}
                                                className="relative pl-6"
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className="
                    absolute -left-1.75 top-1.5
                    h-3.5 w-3.5 rounded-full
                    border-2 border-primary-soft
                    bg-surface
                "
                                                />

                                                <p
                                                    className="
                    text-sm leading-[1.85]
                    text-muted sm:text-base
                "
                                                >
                                                    {highlight}
                                                </p>
                                            </li>
                                        ))}
                                    </ol>

                                </div>
                            </div>

                            {/* Technologies & Engineering Skills */}

                            <div
                                className="
                  relative mt-8 border-t
                  border-border pt-6
                "
                            >
                                <h4
                                    className="
                    mb-4 text-sm font-semibold
                    text-subtle
                  "
                                >
                                    Technologies & engineering skills
                                </h4>

                                <ul className="flex flex-wrap gap-2">
                                    {experience.technologies.map((technology) => (
                                        <li
                                            key={technology}
                                            className="tech-pill"
                                        >
                                            {technology}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;
