import { Icon } from "@yaboywf/font-subsetter/solid/stylex";
import { createSignal, Show } from "solid-js";
import Contributions from "../Contribution/Contribution";
import Projects from "./project.json";
import styles from "./project.stylex";
import ProjectCard from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";

export type ProjectType = {
    title: string;
    image: string;
    link?: string;
    usage: string[];
    description: string;
    features: string[];
    takeaways: string[];
    rows?: string;
    columns?: string;
};

export type SelectedProject = {
    project: ProjectType;
    anchorName: string;
};

export default function Project() {
    const [selected, setSelected] = createSignal<SelectedProject | null>(null);

    const handleProjectClick = (event: MouseEvent) => {
        const container = event.currentTarget as HTMLDivElement;
        const target = event.target;

        if (!(target instanceof Element)) return;

        const button = target.closest<HTMLButtonElement>("button[data-project-index]");

        if (!button || !container.contains(button)) return;

        const index = Number(button.dataset.projectIndex);
        const project = Projects.at(index);

        if (!project) return;

        if (project.title === "View More Projects") {
            window.open("https://github.com/yaboywf?tab=repositories", "_blank", "noopener,noreferrer");
            return;
        }

        setSelected({
            project,
            anchorName: `--project-${index}`,
        });
    };

    return (
        <div sx={styles.container}>
            <Icon sx={styles.icon} style="regular" icon="diagram-project" />

            <h2 sx={styles.heading}>Projects</h2>

            <Contributions />

            {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
            <div sx={styles.grid} onClick={handleProjectClick}>
                {Projects.map((project, index) => (
                    <ProjectCard index={index} project={project} selected={selected()} gridColumn={project.columns} gridRow={project.rows} anchorName={`--project-${index}`} />
                ))}
            </div>

            <Show when={selected()} keyed>
                {(current) => (
                    <>
                        <div sx={styles.overlay} />
                        <ProjectDetail selected={current} setSelected={setSelected} />
                    </>
                )}
            </Show>
        </div>
    );
}
