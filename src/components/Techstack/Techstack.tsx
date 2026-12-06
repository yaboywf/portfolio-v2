import { utilities } from "@/theme.stylex";
import { Icon as CustomIcon } from "@yaboywf/font-subsetter/solid/stylex";
import { createSignal, onSettled } from "solid-js";
import type { ComponentProps } from "solid-js";
import data from "./techstack.json";
import styles from "./techstack.stylex";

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
    let gridRef: HTMLDivElement | null = null;
    const [showIcons, setShowIcons] = createSignal(false);

    onSettled(() => {
        if (!gridRef) return;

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

        observer.observe(gridRef);

        return () => observer.disconnect();
    });

    return (
        <div sx={styles.container}>
            <CustomIcon style="regular" icon="terminal" sx={styles.icon} />
            <h2 sx={styles.title}>Tech Stack</h2>

            <div
                sx={[utilities.grid(350), styles.grid]}
                ref={(element) => {
                    gridRef = element;
                }}
            >
                {Object.entries(data).map(([key, value], i) => (
                    <div sx={[styles.group, showIcons() && styles.animate]} style={{ "transition-delay": `${i * 200}ms` }}>
                        <div sx={[styles.header, styles.truncate]}>
                            <CustomIcon style="regular" icon={icons[key as Category]} />
                            <h3>{key}</h3>
                        </div>

                        <div sx={[utilities.grid(150), styles.items]}>
                            {value.map((item: Item) => (
                                <div sx={styles.item}>
                                    <svg width={24} height={24} aria-hidden="true">
                                        <use href={showIcons() ? `/techstack.svg#${item.custom ? `local-${item.icon}` : item.icon.replace(":", "-")}` : undefined} />
                                    </svg>

                                    <span sx={styles.truncate} textContent={item.name} />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
