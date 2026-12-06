import { createEffect, createSignal } from "solid-js";
import styles from "./experience.stylex";

type Props = {
    text: string;
    speed?: number;
    active: boolean;
};

export default function Typewriter(props: Props) {
    const [displayedText, setDisplayedText] = createSignal(props.text);

    createEffect(
        () => ({
            text: props.text,
            speed: props.speed ?? 20,
            active: props.active,
        }),
        ({ text, speed, active }) => {
            if (!active) {
                setDisplayedText(text);
                return;
            }

            const media = window.matchMedia("(prefers-reduced-motion: reduce)");

            let interval: number | undefined;

            const update = () => {
                clearInterval(interval);

                if (media.matches) {
                    setDisplayedText(text);
                    return;
                }

                let index = 0;

                setDisplayedText("");

                if (!text.length) return;

                interval = window.setInterval(() => {
                    setDisplayedText(text.slice(0, ++index));

                    if (index >= text.length) {
                        clearInterval(interval);
                    }
                }, speed);
            };

            update();

            media.addEventListener("change", update);

            return () => {
                clearInterval(interval);
                media.removeEventListener("change", update);
            };
        },
    );

    return (
        <div sx={styles.typewriter}>
            <pre sx={[styles.terminalPre, styles.typewriterPre, styles.typewriterPlaceholder]} textContent={props.text} />

            <pre aria-hidden="true" sx={[styles.terminalPre, styles.typewriterPre]} textContent={displayedText()} />
        </div>
    );
}
