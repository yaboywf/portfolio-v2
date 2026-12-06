import { lenis } from "../Lenis/smooth-scroll";
import { getProjectImage } from "./ProjectCard";
import { Icon } from "@yaboywf/font-subsetter/solid/stylex";
import { createSignal, onSettled, type Setter } from "solid-js";
import type { SelectedProject } from "./Project";
import styles from "./project.stylex";

type Props = {
    selected: SelectedProject;
    setSelected: Setter<SelectedProject | null>;
};

export default function ProjectDetail(props: Props) {
    let ref: HTMLDivElement | null = null;

    const project = props.selected.project;
    const [open, setOpen] = createSignal(false);

    onSettled(() => {
        lenis?.stop();

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const frame = requestAnimationFrame(() => {
            setOpen(true);
        });

        return () => {
            cancelAnimationFrame(frame);

            lenis?.start();

            document.body.style.overflow = previousOverflow;
        };
    });

    const handleClose = async () => {
        const element = ref;

        if (!element || !open()) return;

        setOpen(false);

        await new Promise<void>((resolve) => {
            requestAnimationFrame(() => resolve());
        });

        const animations = element
            .getAnimations()
            .filter((animation) => animation instanceof CSSTransition && ["top", "left", "width", "height", "translate"].includes(animation.transitionProperty));

        await Promise.allSettled(animations.map((animation) => animation.finished));

        props.setSelected(null);
    };

    const picture = project.image ? (
        <picture sx={styles.detailPicture}>
            <source srcset={getProjectImage(project.image, "jxl")} type="image/jxl" />

            <img sx={styles.detailImage} src={getProjectImage(project.image, "webp")} alt={project.title} loading="lazy" decoding="async" />
        </picture>
    ) : null;

    const link = project.link ? (
        <a sx={[styles.button, styles.link]} href={project.link} target="_blank" rel="noopener noreferrer" aria-label="View Project">
            <Icon style="brands" icon="github" />
        </a>
    ) : null;

    return (
        <div
            ref={(element) => {
                ref = element;
            }}
            data-lenis-prevent
            sx={[styles.card, styles.detail, styles.detailAnchor(props.selected.anchorName), open() && styles.detailOpen]}
        >
            <h1 sx={styles.detailTitle}>{project.title}</h1>

            <div sx={[styles.techstack, styles.detailContent, open() && styles.detailContentVisible]}>
                {project.usage.map((tech) => (
                    <span sx={styles.techstackItem} textContent={tech} />
                ))}
            </div>

            <div sx={[styles.information, styles.detailContent, open() && styles.detailContentVisible]}>
                {picture}

                <p sx={styles.description} textContent={project.description} />

                <div sx={styles.detailSection}>
                    <p sx={styles.detailSectionTitle}>Features</p>

                    <ul sx={styles.detailSectionList}>
                        {project.features.map((feature) => (
                            <li sx={styles.detailSectionItem} textContent={feature} />
                        ))}
                    </ul>
                </div>

                <div sx={styles.detailSection}>
                    <p sx={styles.detailSectionTitle}>Key Takeaways</p>

                    <ul sx={styles.detailSectionList}>
                        {project.takeaways.map((takeaway) => (
                            <li sx={styles.detailSectionItem} textContent={takeaway} />
                        ))}
                    </ul>
                </div>
            </div>

            <div sx={[styles.links, styles.detailContent, open() && styles.detailContentVisible]}>
                {link}

                <button sx={styles.button} onClick={handleClose} type="button" aria-label="Close project details">
                    <Icon style="regular" icon="xmark" aria-hidden="true" />
                </button>
            </div>
        </div>
    );
}
