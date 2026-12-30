import {
    GraduationCap,
    BookOpen,
    Award,
    CalendarDays,
    MapPin,
    Check,
} from "lucide-react";

import {
    education,
    certifications,
} from "../data/profile";

function Education() {
    return (
        <section
            id="education"
            tabIndex={-1}
            aria-labelledby="education-heading"
            className="
        section-shell
        border-t border-border
        bg-surface/20
      "
        >
            <div className="section-container">

                {/* Section Heading */}

                <div className="mb-10">
                    <h2
                        id="education-heading"
                        className="section-heading"
                    >
                        Education &{" "}

                        <span className="gradient-text">
                            Certifications
                        </span>
                    </h2>
                </div>

                {/* Academic Qualifications */}

                <div className="grid gap-5 md:grid-cols-2">
                    {education.map((item) => {
                        const EducationIcon =
                            item.id === "btech"
                                ? GraduationCap
                                : BookOpen;

                        return (
                            <article
                                key={item.id}
                                aria-labelledby={`education-${item.id}`}
                                className="
                  surface-card flex min-w-0
                  flex-col p-5 sm:p-7
                "
                            >

                                {/* Icon and Completion Status */}

                                <div className="flex items-center justify-between gap-3">
                                    <div
                                        className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-xl border border-primary/20
                      bg-primary/10 text-primary-soft
                    "
                                    >
                                        <EducationIcon
                                            size={24}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <span
                                        className="
                      inline-flex items-center gap-1.5
                      rounded-full border border-success/20
                      bg-success/10 px-3 py-1.5
                      text-xs font-medium text-success
                    "
                                    >
                                        <Check
                                            size={13}
                                            aria-hidden="true"
                                        />

                                        {item.status}
                                    </span>
                                </div>

                                {/* Qualification */}

                                <h3
                                    id={`education-${item.id}`}
                                    className="
                    mt-6 font-display text-xl
                    font-semibold leading-snug
                    text-foreground sm:text-2xl
                  "
                                >
                                    {item.degree}
                                </h3>

                                {item.specialization && (
                                    <p className="mt-2 font-medium text-primary-soft">
                                        {item.specialization}
                                    </p>
                                )}

                                <p
                                    className="
                    mt-4 text-sm leading-relaxed
                    text-subtle
                  "
                                >
                                    {item.institution}
                                </p>

                                {/* Academic Metadata */}

                                <div className="mt-5 space-y-2.5">
                                    <p className="flex items-center gap-2 text-sm text-muted">
                                        <CalendarDays
                                            size={16}
                                            aria-hidden="true"
                                        />

                                        {item.duration}
                                    </p>

                                    {item.location && (
                                        <p className="flex items-start gap-2 text-sm text-muted">
                                            <MapPin
                                                size={16}
                                                className="mt-0.5 shrink-0"
                                                aria-hidden="true"
                                            />

                                            {item.location}
                                        </p>
                                    )}
                                </div>

                                {/* Academic Result */}

                                <div className="mt-auto pt-6">
                                    <div className="border-t border-border pt-5">
                                        <p className="font-mono text-2xl font-bold text-primary-soft">
                                            {item.result}
                                        </p>

                                        <p className="mt-1 text-xs text-muted">
                                            Academic result
                                        </p>
                                    </div>
                                </div>

                            </article>
                        );
                    })}
                </div>

                {/* Professional Certifications */}

                <div className="mt-10">
                    <h3
                        className="
              mb-5 font-display text-xl
              font-semibold text-foreground
            "
                    >
                        Professional Certification
                    </h3>

                    <div className="grid gap-4">
                        {certifications.map((certificate) => (
                            <article
                                key={certificate.id}
                                className="
                  surface-card flex flex-col
                  items-start gap-4
                  p-5 sm:flex-row sm:p-6
                "
                            >

                                {/* Certificate Icon */}

                                <div
                                    className="
                    flex h-12 w-12 shrink-0
                    items-center justify-center
                    rounded-xl border border-amber-500/20
                    bg-amber-500/10 text-amber-400
                  "
                                >
                                    <Award
                                        size={26}
                                        aria-hidden="true"
                                    />
                                </div>

                                {/* Certificate Information */}

                                <div className="min-w-0">
                                    <h4
                                        className="
                      font-display text-lg
                      font-semibold leading-snug
                      text-foreground
                    "
                                    >
                                        {certificate.title}
                                    </h4>

                                    <p className="mt-2 text-sm text-muted">
                                        {certificate.instructor}
                                        {" · "}
                                        {certificate.platform}
                                    </p>

                                    <span className="tech-pill mt-4">
                                        {certificate.category}
                                    </span>
                                </div>

                            </article>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Education;
