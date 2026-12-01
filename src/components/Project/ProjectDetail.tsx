import { lenis } from "../Lenis/smooth-scroll";
import { getProjectImage } from "./ProjectCard";
import { Icon } from "@yaboywf/font-subsetter/react";
import { useEffect, useRef, useState, type Dispatch, type StateUpdater } from "preact/hooks";
import type { SelectedProject } from "./Project";
import styles from "./project.stylex";
import "@stylexjs/stylex";

type Props = {
    selected: SelectedProject;
    setSelected: Dispatch<StateUpdater<SelectedProject | null>>;
};

const ProjectDetail = ({ selected, setSelected }: Props) => {
    const ref = useRef<HTMLDivElement | null>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        lenis?.stop();

        document.body.style.overflow = "hidden";

        const frame = requestAnimationFrame(() => {
            setOpen(true);
        });

        return () => {
            cancelAnimationFrame(frame);

            lenis?.start();

            document.body.style.overflow = "";
        };
    }, []);

    const handleClose = async () => {
        const element = ref.current;
        if (!element || !open) return;

        setOpen(false);

        await new Promise<void>((resolve) => {
            requestAnimationFrame(() => resolve());
        });

        const animations = element
            .getAnimations()
            .filter((animation) => animation instanceof CSSTransition && ["top", "left", "width", "height", "translate"].includes(animation.transitionProperty));

        await Promise.allSettled(animations.map((animation) => animation.finished));

        setSelected(null);
    };

    return (
        <div ref={ref} data-lenis-prevent sx={[styles.card, styles.detail, styles.detailAnchor(selected.anchorName), open && styles.detailOpen]}>
            <h1 sx={styles.detailTitle}>{selected.project.title}</h1>

            <div sx={[styles.techstack, styles.detailContent, open && styles.detailContentVisible]}>
                {selected.project.usage.map((tech) => (
                    <span sx={styles.techstackItem} key={tech}>
                        {tech}
                    </span>
                ))}
            </div>

            <div sx={[styles.information, styles.detailContent, open && styles.detailContentVisible]}>
                {selected.project.image && (
                    <picture sx={styles.detailPicture}>
                        <source srcSet={getProjectImage(selected.project.image, "jxl")} type="image/jxl" />

                        <img sx={styles.detailImage} src={getProjectImage(selected.project.image, "webp")} alt={selected.project.title} loading="lazy" decoding="async" />
                    </picture>
                )}

                <p sx={styles.description}>{selected.project.description}</p>

                <div sx={styles.detailSection}>
                    <p sx={styles.detailSectionTitle}>Features</p>
                    <ul sx={styles.detailSectionList}>
                        {selected.project.features.map((feature) => (
                            <li key={`${selected.project.title}-${feature}`} sx={styles.detailSectionItem}>
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>

                <div sx={styles.detailSection}>
                    <p sx={styles.detailSectionTitle}>Key Takeaways</p>
                    <ul sx={styles.detailSectionList}>
                        {selected.project.takeaways.map((takeaway) => (
                            <li key={`${selected.project.title}-${takeaway}`} sx={styles.detailSectionItem}>
                                {takeaway}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div sx={[styles.links, styles.detailContent, open && styles.detailContentVisible]}>
                {selected.project.link && (
                    <a sx={[styles.button, styles.link]} href={selected.project.link} target="_blank" rel="noopener noreferrer" aria-label="View Project">
                        <Icon style="brands" icon="github" />
                    </a>
                )}

                <button sx={styles.button} onClick={handleClose} type="button" aria-label="Close project details">
                    <Icon style="regular" icon="xmark" aria-hidden="true" />
                </button>
            </div>
        </div>
    );
};

export default ProjectDetail;
