import {
    Image,
    Code2,
    ArrowUpRight,
} from "lucide-react";

function AlgorithmicProjectCard({ project }) {
    return (
        <article
            aria-labelledby={`algorithmic-${project.id}`}
            className="
        surface-card interactive-card
        p-5 sm:p-7
      "
        >
            <div
                className="
          grid items-start gap-6
          lg:grid-cols-[1fr_1.5fr]
          lg:gap-10
        "
            >

                {/* Algorithmic Project Overview */}

                <div className="min-w-0">

                    <div
                        className="
              mb-5 flex h-12 w-12
              items-center justify-center
              rounded-xl border border-primary/20
              bg-primary/10 text-primary-soft
            "
                    >
                        <Image size={23} aria-hidden="true" />
                    </div>

                    <h4
                        id={`algorithmic-${project.id}`}
                        className="
              font-display text-2xl
              font-semibold text-foreground
            "
                    >
                        {project.title}
                    </h4>

                    <p className="mt-2 text-sm font-medium text-primary-soft">
                        {project.subtitle}
                    </p>

                    <p
                        className="
              mt-4 text-sm leading-[1.85]
              text-muted
            "
                    >
                        {project.description}
                    </p>

                    {/* Honest Project Classification */}

                    <div
                        className="
              mt-4 rounded-lg
              border border-border
              bg-background/50 p-3
            "
                    >
                        <p
                            className="
                text-xs font-medium
                leading-relaxed text-subtle
              "
                        >
                            {project.badge}
                        </p>
                    </div>

                    {/* GitHub Repository Only */}

                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} repository`}
                        className="
              button-base button-secondary
              mt-5 w-full sm:w-auto
            "
                    >
                        <Code2 size={17} aria-hidden="true" />

                        View Repository

                        <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                        />
                    </a>
                </div>

                {/* Algorithmic Contributions */}

                <div
                    className="
            min-w-0 border-t border-border pt-6
            lg:border-l lg:border-t-0
            lg:pl-9 lg:pt-0
          "
                >
                    <h5
                        className="
              font-display text-lg
              font-semibold text-foreground
            "
                    >
                        Core implementation
                    </h5>

                    <ul
                        className="
              mt-4 list-disc space-y-3 pl-5
              text-sm leading-[1.85]
              text-muted marker:text-primary-soft
            "
                    >
                        {project.highlights.map((highlight) => (
                            <li key={highlight}>
                                {highlight}
                            </li>
                        ))}
                    </ul>

                    {/* Algorithmic Technologies */}

                    <div className="mt-6">
                        <h5 className="mb-3 text-sm font-semibold text-subtle">
                            Technologies & techniques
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

export default AlgorithmicProjectCard;
