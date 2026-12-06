import { Icon } from "@yaboywf/font-subsetter/react/stylex";
import { useEffect, useRef, useState } from "preact/hooks";
import styles from "./experience.stylex";
import Typewriter from "./TypeWriter";
import "@stylexjs/stylex";

const text = `
[ WORK EXPERIENCE ]
[ ROLE ]                            [ Company ]                                             [ PERIOD ]   
- Temporary Warehouse Assistant     Singapore Post Ltd.                                     Part-Time
- Temporary Phone Handler           Mercantile Pacific Asia Pte. Ltd.                       Part-Time
- Assistant Manager                 Advanced Remanufacturing and Technology Centre (ARTC)   Internship

-------------------------------------------------------
END OF FILE
    `;

const Experience = () => {
    const sectionRef = useRef<HTMLDivElement | null>(null);
    const [shouldType, setShouldType] = useState(false);

    useEffect(() => {
        const element = sectionRef.current;
        if (!element) return;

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

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={sectionRef} sx={styles.container}>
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
                    {shouldType && <Typewriter text={text} />}
                </div>
            </div>
        </div>
    );
};

export default Experience;
