import { utilities } from "../../theme.stylex";
import { Icon } from "@iconify-icon/react";
import { Icon as CustomIcon } from "@yaboywf/font-subsetter/react/stylex";
import { useRef, useEffect, useState } from "preact/hooks";
import type { ComponentProps } from "preact";
import data from "./techstack.json";
import styles from "./techstack.stylex";
import "@stylexjs/stylex";

type Category = keyof typeof data;
type Item = {
    name: string;
    icon: string;
    custom?: boolean;
};

const icons = {
    Frontend: "code",
    Backend: "server",
    Databases: "database",
    DevOps: "infinity",
    Mobile: "mobile",
    "Game Development": "gamepad",
} as const satisfies Record<Category, ComponentProps<typeof CustomIcon>["icon"]>;

export default function Techstack() {
    const gridRef = useRef<HTMLDivElement>(null);
    const [showIcons, setShowIcons] = useState(false);

    useEffect(() => {
        const element = gridRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShowIcons(true);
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
        <div sx={styles.container}>
            <CustomIcon style="regular" icon="terminal" sx={styles.icon} />
            <h2 sx={styles.title}>Tech Stack</h2>

            <div sx={[utilities.grid(350), styles.grid]} ref={gridRef}>
                {Object.entries(data).map(([key, value], i) => (
                    <div sx={[styles.group, showIcons && styles.animate]} key={key} style={{ transitionDelay: `${i * 200}ms` }}>
                        <div sx={[styles.header, styles.truncate]}>
                            <CustomIcon style="regular" icon={icons[key as Category]} />
                            <h3>{key}</h3>
                        </div>

                        <div sx={[utilities.grid(150), styles.items]}>
                            {value.map((item: Item) => (
                                <div sx={styles.item} key={item.name}>
                                    {item.custom ? (
                                        <img src={`/techstack/${item.icon}.svg`} width="25" height="25" loading="lazy" alt={item.name} />
                                    ) : showIcons ? (
                                        <Icon icon={item.icon} width="24" height="24" noobserver />
                                    ) : (
                                        <span sx={styles.iconPlaceholder} aria-hidden="true" />
                                    )}
                                    <span sx={styles.truncate}>{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
