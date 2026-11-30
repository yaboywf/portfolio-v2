import { Icon } from "@iconify-icon/react";
import { Icon as CustomIcon } from "@yaboywf/font-subsetter/react";
import { useRef, useEffect, useState } from "preact/hooks";
import type { ComponentProps } from "preact";
import data from "./techstack.json";
import styles from "./techstack.module.css";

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
                    element.classList.add(styles.animate);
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
        <div class={styles.techstack_container}>
            <CustomIcon style="regular" icon="terminal" />
            <h2>Tech Stack</h2>
            <p>Tools I use to design, build and ship products</p>

            <div class={styles.techstack_grid} ref={gridRef}>
                {Object.entries(data).map(([key, value], i) => (
                    <div class={styles.techstack_group} key={key} style={{ transitionDelay: `${i * 200}ms` }}>
                        <div class={styles.techstack_header}>
                            <CustomIcon style="regular" icon={icons[key as Category]} />
                            <h3>{key}</h3>
                        </div>
                        <div class={styles.techstack_items}>
                            {value.map((item: Item) => (
                                <div class={styles.techstack_item} key={item.name}>
                                    {item.custom ? (
                                        <img src={`/techstack/${item.icon}.svg`} width="25" height="25" loading="lazy" alt={item.name} />
                                    ) : showIcons ? (
                                        <Icon icon={item.icon} width="25" height="25" noobserver />
                                    ) : (
                                        <span className={styles.icon_placeholder} aria-hidden="true" />
                                    )}
                                    <span>{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
