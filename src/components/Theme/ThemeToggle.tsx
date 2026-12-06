import { Icon } from "@yaboywf/font-subsetter/solid/stylex";
import { createSignal, onSettled } from "solid-js";
import styles from "./themeToggle.stylex";

type Theme = "system" | "light" | "dark";

export default function ThemeToggle() {
    const [theme, setTheme] = createSignal<Theme>("system");

    onSettled(() => {
        const saved = document.documentElement.dataset.theme;

        if (saved === "light" || saved === "dark") {
            setTheme(saved);
        }
    });

    const selectTheme = (value: Theme) => {
        if (value === theme()) return;

        const update = () => {
            setTheme(value);

            if (value === "system") {
                delete document.documentElement.dataset.theme;
            } else {
                document.documentElement.dataset.theme = value;
            }

            try {
                localStorage.setItem("theme", value);
            } catch {}
        };

        if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            document.startViewTransition(update);
        } else {
            update();
        }
    };

    return (
        <fieldset sx={styles.container} aria-label="Colour theme">
            <button
                type="button"
                sx={[styles.button, theme() === "system" && styles.selected]}
                aria-label="System theme"
                aria-pressed={theme() === "system" ? "true" : "false"}
                onClick={() => selectTheme("system")}
            >
                <Icon style="regular" icon="desktop" />
            </button>

            <button
                type="button"
                sx={[styles.button, theme() === "light" && styles.selected]}
                aria-label="Light theme"
                aria-pressed={theme() === "light" ? "true" : "false"}
                onClick={() => selectTheme("light")}
            >
                <Icon style="regular" icon="sun" />
            </button>

            <button
                type="button"
                sx={[styles.button, theme() === "dark" && styles.selected]}
                aria-label="Dark theme"
                aria-pressed={theme() === "dark" ? "true" : "false"}
                onClick={() => selectTheme("dark")}
            >
                <Icon style="regular" icon="moon" />
            </button>
        </fieldset>
    );
}
