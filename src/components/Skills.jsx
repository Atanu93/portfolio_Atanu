import {
    Code2,
    Monitor,
    Server,
    Database,
    Sparkles,
    Wrench,
    GraduationCap,
    BookOpen,
} from "lucide-react";

import { skillGroups } from "../data/profile";

const categoryIcons = {
    languages: Code2,
    frontend: Monitor,
    backend: Server,
    databases: Database,
    "ai-integrations": Sparkles,
    tools: Wrench,
    "core-cs": GraduationCap,
    exploring: BookOpen,
};

const skillLevels = [
    {
        name: "Core",
        description: "Primary technical toolkit",
        label: "text-emerald-400",
        badge:
            "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
    },
    {
        name: "Working",
        description: "Practical and project-based knowledge",
        label: "text-sky-400",
        badge:
            "border-sky-500/20 bg-sky-500/10 text-sky-300",
    },
    {
        name: "Exploring",
        description: "Currently learning",
        label: "text-amber-400",
        badge:
            "border-amber-500/20 bg-amber-500/10 text-amber-300",
    },
];

function SkillGroupCard({ group }) {
    const CategoryIcon =
        categoryIcons[group.id] ?? Code2;

    const isExploring =
        group.id === "exploring";

    return (
        <article
            aria-labelledby={`skill-${group.id}`}
            className={`
        surface-card min-w-0 p-5 sm:p-6
        ${isExploring ? "border-primary/30" : ""}
      `}
        >

            {/* Category Heading */}

            <div className="flex items-center gap-3">

                <div
                    className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl border border-primary/20
            bg-primary/10 text-primary-soft
          "
                >
                    <CategoryIcon
                        size={22}
                        aria-hidden="true"
                    />
                </div>

                <h3
                    id={`skill-${group.id}`}
                    className="
            font-display text-lg
            font-semibold leading-snug
            text-foreground
          "
                >
                    {group.title}
                </h3>
            </div>

            {/* Skills Grouped by Practical Experience */}

            <div className="mt-6 space-y-5">
                {skillLevels.map((level) => {
                    const matchingSkills =
                        group.skills.filter(
                            (skill) => skill.level === level.name
                        );

                    if (matchingSkills.length === 0) {
                        return null;
                    }

                    return (
                        <div key={level.name}>

                            {/* Experience Level */}

                            <h4
                                className={`
                  mb-3 text-xs font-semibold
                  ${level.label}
                `}
                            >
                                {level.name}
                            </h4>

                            {/* Skill Badges */}

                            <ul className="flex flex-wrap gap-2">
                                {matchingSkills.map((skill) => (
                                    <li
                                        key={skill.name}
                                        className={`
                      max-w-full border
                      px-3 py-1.5
                      text-xs font-medium leading-relaxed
                      ${skill.context
                                                ? "w-full rounded-xl"
                                                : "rounded-full"
                                            }
                      ${level.badge}
                    `}
                                    >

                                        <span>{skill.name}</span>

                                        {skill.context && (
                                            <span
                                                className="
                          mt-1 block text-xs
                          font-normal text-muted
                        "
                                            >
                                                {skill.context}
                                            </span>
                                        )}

                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </article>
    );
}

function Skills() {
    return (
        <section
            id="skills"
            tabIndex={-1}
            aria-labelledby="skills-heading"
            className="section-shell border-t border-border"
        >
            <div className="section-container">

                {/* Section Heading */}

                <div className="mb-8">
                    <h2
                        id="skills-heading"
                        className="section-heading"
                    >
                        Technical{" "}

                        <span className="gradient-text">
                            Toolkit
                        </span>
                    </h2>
                </div>

                {/* Skill Level Legend */}

                <div
                    className="
            mb-8 flex flex-wrap gap-x-6 gap-y-3
          "
                >
                    {skillLevels.map((level) => (
                        <div
                            key={level.name}
                            className="flex flex-wrap items-center gap-2"
                        >
                            <span
                                className={`
                  rounded-full border px-3 py-1
                  text-xs font-medium
                  ${level.badge}
                `}
                            >
                                {level.name}
                            </span>

                            <span className="text-xs text-muted">
                                {level.description}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Skill Categories */}

                <div
                    className="
            grid gap-5
            md:grid-cols-2
          "
                >
                    {skillGroups.map((group) => (
                        <SkillGroupCard
                            key={group.id}
                            group={group}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Skills;
