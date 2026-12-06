import { Icon } from "@yaboywf/font-subsetter/solid/stylex";
import { createSignal, onSettled } from "solid-js";
import styles from "./experience.stylex";
import Typewriter from "./TypeWriter";

const text = `
[ WORK EXPERIENCE ]
[ ROLE ]                            [ Company ]                                             [ PERIOD ]
- Temporary Warehouse Assistant     Singapore Post Ltd.                                     Part-Time
- Temporary Phone Handler           Mercantile Pacific Asia Pte. Ltd.                       Part-Time
- Assistant Manager                 Advanced Remanufacturing and Technology Centre (ARTC)   Internship

-------------------------------------------------------
END OF FILE
    `;

export default function Experience() {
    let sectionRef: HTMLDivElement | null = null;

    const [shouldType, setShouldType] = createSignal(false);

    onSettled(() => {
        if (!sectionRef) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldType(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.2,
            },
        );

        observer.observe(sectionRef);

        return () => observer.disconnect();
    });

    return (
        <div
            ref={(element) => {
                sectionRef = element;
            }}
            sx={styles.container}
        >
            <Icon style="regular" icon="briefcase" sx={styles.icon} />
            <h2 sx={styles.title}>Work Experience</h2>

            <div sx={styles.terminal}>
                <div sx={styles.terminalHeader}>
                    <div sx={[styles.circle, styles.red]} />
                    <div sx={[styles.circle, styles.yellow]} />
                    <div sx={[styles.circle, styles.green]} />
                    <div>~/Dylan/Experience</div>
                </div>

                <div sx={styles.terminalBody}>
                    <p>$ cat experience.txt</p>

                    <Typewriter text={text} active={shouldType()} />
                </div>
            </div>
        </div>
    );
}
