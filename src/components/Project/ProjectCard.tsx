import type { ProjectType, SelectedProject } from "./Project";
import styles from "./project.stylex";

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

export default function ProjectCard(props: Props) {
    const image = props.project.image;

    const picture = image ? (
        <picture sx={styles.cardPicture}>
            <source srcset={getProjectImage(image, "jxl")} type="image/jxl" />
            <img sx={styles.cardImage} src={getProjectImage(image, "webp")} alt={props.project.title} loading="lazy" decoding="async" />
        </picture>
    ) : null;

    return (
        <button
            sx={[
                styles.card,
                styles.placement(props.gridColumn ?? "auto", props.gridRow ?? "auto"),
                styles.anchor(props.anchorName),
                props.selected?.project.title === props.project.title && styles.hidden,
            ]}
            type="button"
            data-project-index={props.index}
            aria-label={props.project.title}
        >
            {picture}

            <p sx={styles.cardTitle} textContent={props.project.title} />
        </button>
    );
}
