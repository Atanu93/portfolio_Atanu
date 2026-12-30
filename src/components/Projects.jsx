import ProjectCard from "./ProjectCard";
import AlgorithmicProjectCard from "./AlgorithmicProjectCard";

import {
    projects,
    algorithmicProjects,
} from "../data/profile";

function Projects() {
    return (
        <section
            id="projects"
            tabIndex={-1}
            aria-labelledby="projects-heading"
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
                        id="projects-heading"
                        className="section-heading"
                    >
                        Selected{" "}

                        <span className="gradient-text">
                            Projects
                        </span>
                    </h2>

                    <p className="section-description">
                        Full-stack applications combining secure
                        authentication, responsive interfaces,
                        real-time communication, and practical
                        AI integrations.
                    </p>
                </div>

                {/* Flagship Projects */}

                <div>
                    <h3
                        className="
              mb-6 font-display text-xl
              font-semibold text-foreground
              sm:text-2xl
            "
                    >
                        Flagship Full-Stack Projects
                    </h3>

                    <div className="grid gap-6">
                        {projects
                            .filter((project) => project.featured)
                            .map((project) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                />
                            ))}
                    </div>
                </div>

                {/* Secondary Algorithmic Projects */}

                {algorithmicProjects.length > 0 && (
                    <div className="mt-14 sm:mt-16">
                        <h3
                            className="
                mb-6 font-display text-xl
                font-semibold text-foreground
                sm:text-2xl
              "
                        >
                            Algorithmic Project
                        </h3>

                        <div className="grid gap-5">
                            {algorithmicProjects.map((project) => (
                                <AlgorithmicProjectCard
                                    key={project.id}
                                    project={project}
                                />
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
}

export default Projects;
