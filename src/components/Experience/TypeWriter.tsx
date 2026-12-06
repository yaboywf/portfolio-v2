import { useEffect, useRef } from "preact/hooks";
import styles from "./experience.stylex";
import "@stylexjs/stylex";

type TypewriterProps = {
    text: string;
    speed?: number;
};

export default function Typewriter({ text, speed = 20 }: TypewriterProps) {
    const ref = useRef<HTMLPreElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        let interval: number | undefined;

        const update = () => {
            clearInterval(interval);

            if (media.matches) {
                element.textContent = text;
                return;
            }

            let index = 0;
            element.textContent = "";

            if (!text.length) return;

            interval = window.setInterval(() => {
                element.textContent = text.slice(0, ++index);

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
    }, [text, speed]);

    return (
        <div sx={styles.typewriter}>
            <pre aria-hidden="true" sx={[styles.terminalPre, styles.typewriterPre, styles.typewriterPlaceholder]}>
                {text}
            </pre>
            <pre ref={ref} sx={[styles.terminalPre, styles.typewriterPre]} />
        </div>
    );
}
