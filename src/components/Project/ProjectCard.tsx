import type { ProjectType, SelectedProject } from "./Project";
import styles from "./project.stylex";
import "@stylexjs/stylex";

const jxlImages = import.meta.glob("../../assets/projects/*.{jpg,jpeg,png,webp}", {
    eager: true,
    query: "?format=jxl",
    import: "default",
}) as Record<string, string>;

const webpImages = import.meta.glob("../../assets/projects/*.{jpg,jpeg,png,webp}", {
    eager: true,
    query: "?format=webp",
    import: "default",
}) as Record<string, string>;

export const getProjectImage = (filename: string, format: "jxl" | "webp") => {
    const images = format === "jxl" ? jxlImages : webpImages;
    return images[`../../assets/projects/${filename}`];
};

type Props = {
    gridColumn?: string;
    gridRow?: string;
    project: ProjectType;
    index: number;
    anchorName: string;
    selected: SelectedProject | null;
};

const ProjectCard = ({ gridColumn, gridRow, project, anchorName, selected, index }: Props) => {
    return (
        <button
            sx={[styles.card, styles.placement(gridColumn ?? "auto", gridRow ?? "auto"), styles.anchor(anchorName), selected?.project.title === project.title && styles.hidden]}
            type="button"
            data-project-index={index}
        >
            {project.image && (
                <picture sx={styles.cardPicture}>
                    <source srcSet={getProjectImage(project.image, "jxl")} type="image/jxl" />
                    <img sx={styles.cardImage} src={getProjectImage(project.image, "webp")} alt={project.title} loading="lazy" decoding="async" />
                </picture>
            )}

            <p sx={styles.cardTitle}>{project.title}</p>
        </button>
    );
};

export default ProjectCard;
