import { Icon } from "@yaboywf/font-subsetter/react";
import { useState } from "preact/hooks";
import type { TargetedMouseEvent } from "preact";
import Contributions from "../Contribution/Contribution";
import Projects from "./project.json";
import styles from "./project.module.css";
import ProjectCard from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";

export type ProjectType = {
    title: string;
    image: string;
    link?: string;
    usage: string[];
    description: string;
    rows?: string;
    columns?: string;
};

export type SelectedProject = {
    project: ProjectType;
    anchorName: string;
};

const Project = () => {
    const [selected, setSelected] = useState<SelectedProject | null>(null);

    const handleProjectClick = (event: TargetedMouseEvent<HTMLDivElement>) => {
        const button = (event.target as Element).closest<HTMLButtonElement>("button[data-project-index]");

        if (!button || !event.currentTarget?.contains(button)) return;

        const index = Number(button.dataset.projectIndex);
        const project = Projects.at(index);

        if (!project) return;

        if (project.title === "View More Projects") {
            window.open("https://github.com/yaboywf?tab=repositories", "_blank", "noopener,noreferrer");
        } else {
            setSelected({
                project,
                anchorName: `--project-${index}`,
            });
        }
    };

    return (
        <div class={styles.project_container}>
            <Icon style="regular" icon="diagram-project" />
            <h2>Projects</h2>

            <Contributions />

            {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
            <div class={styles.project_grid} onClick={handleProjectClick}>
                {Projects.map((project, index) => (
                    <ProjectCard
                        key={project.title}
                        index={index}
                        project={project}
                        selected={selected}
                        gridColumn={project.columns}
                        gridRow={project.rows}
                        anchorName={`--project-${index}`}
                    />
                ))}
            </div>

            {selected && <div className={styles.overlay} />}

            {selected && <ProjectDetail selected={selected} setSelected={setSelected} />}
        </div>
    );
};

export default Project;
