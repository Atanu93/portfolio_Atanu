import {
    Sparkles,
    MessagesSquare,
    GraduationCap,
    Code2,
    ExternalLink,
    ArrowUpRight,
} from "lucide-react";

const projectIcons = {
    imagify: Sparkles,
    chatify: MessagesSquare,
    "e-learning": GraduationCap,
};

const accentStyles = {
    violet: {
        icon: "bg-violet-500/10 text-violet-400 border-violet-500/20",
        text: "text-violet-400",
        line: "bg-violet-500",
        marker: "marker:text-violet-400",
    },

    cyan: {
        icon: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
        text: "text-cyan-400",
        line: "bg-cyan-500",
        marker: "marker:text-cyan-400",
    },

    emerald: {
        icon: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        text: "text-emerald-400",
        line: "bg-emerald-500",
        marker: "marker:text-emerald-400",
    },
};

function ProjectCard({ project }) {
    const ProjectIcon =
        projectIcons[project.id] ?? Code2;

    const accent =
        accentStyles[project.accent] ?? accentStyles.violet;

    return (
        <article
            aria-labelledby={`project-${project.id}`}
            className="
        surface-card interactive-card
        relative overflow-hidden
      "
        >

            {/* Project Accent */}

            <div
                aria-hidden="true"
                className={`h-1 ${accent.line}`}
            />

            <div
                className="
          grid gap-7 p-5 sm:p-7
          lg:grid-cols-[1fr_1.5fr]
          lg:gap-10 lg:p-8
        "
            >

                {/* Project Overview */}

                <div className="flex min-w-0 flex-col">

                    {/* Project Icon */}

                    <div
                        className={`
              mb-5 flex h-14 w-14
              items-center justify-center
              rounded-xl border
              ${accent.icon}
            `}
                    >
                        <ProjectIcon
                            size={26}
                            aria-hidden="true"
                        />
                    </div>

                    {/* Project Category */}

                    <p
                        className="
              mb-2 text-xs font-medium
              text-muted
            "
                    >
                        {project.category}
                    </p>

                    {/* Project Title */}

                    <h4
                        id={`project-${project.id}`}
                        className="
              font-display text-2xl
              font-bold leading-snug
              text-foreground sm:text-3xl
            "
                    >
                        {project.title}
                    </h4>

                    {/* Project Subtitle */}

                    <p
                        className={`
              mt-2 text-base font-medium
              ${accent.text}
            `}
                    >
                        {project.subtitle}
                    </p>

                    {/* Project Description */}

                    <p
                        className="
              mt-5 text-sm leading-[1.85]
              text-muted sm:text-base
            "
                    >
                        {project.description}
                    </p>

                    {/* Project Links */}

                    <div
                        className="
              mt-7 flex flex-col gap-3
              sm:flex-row sm:flex-wrap
            "
                    >
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.title} live demo`}
                                className="
                  button-base button-primary
                  w-full sm:w-auto
                "
                            >
                                <ExternalLink
                                    size={17}
                                    aria-hidden="true"
                                />

                                Live Demo
                            </a>
                        )}

                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${project.title} on GitHub`}
                                className="
                  button-base button-secondary
                  w-full sm:w-auto
                "
                            >
                                <Code2
                                    size={17}
                                    aria-hidden="true"
                                />

                                GitHub

                                <ArrowUpRight
                                    size={14}
                                    aria-hidden="true"
                                />
                            </a>
                        )}
                    </div>
                </div>

                {/* Project Engineering Details */}

                <div
                    className="
            min-w-0 border-t border-border pt-6
            lg:border-l lg:border-t-0
            lg:pl-9 lg:pt-0
          "
                >

                    {/* Technical Contributions */}

                    <h5
                        className="
              font-display text-lg
              font-semibold text-foreground
            "
                    >
                        Technical contributions
                    </h5>

                    <ul
                        className={`
              mt-4 list-disc space-y-3 pl-5
              text-sm leading-[1.85]
              text-muted
              ${accent.marker}
            `}
                    >
                        {project.highlights.map((highlight) => (
                            <li key={highlight}>
                                {highlight}
                            </li>
                        ))}
                    </ul>

                    {/* Technology Stack */}

                    <div className="mt-6">
                        <h5 className="mb-3 text-sm font-semibold text-subtle">
                            Technology stack
                        </h5>

                        <ul className="flex flex-wrap gap-2">
                            {project.technologies.map((technology) => (
                                <li
                                    key={technology}
                                    className="tech-pill"
                                >
                                    {technology}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

            </div>
        </article>
    );
}

export default ProjectCard;
