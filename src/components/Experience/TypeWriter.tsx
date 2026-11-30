import { useEffect, useRef } from "preact/hooks";
import styles from "./experience.module.css";

type TypewriterProps = {
    text: string;
    speed?: number;
};

export default function Typewriter({ text, speed = 20 }: TypewriterProps) {
    const ref = useRef<HTMLPreElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        let index = 0;
        element.textContent = "";

        if (!text.length) return;

        const interval = window.setInterval(() => {
            element.textContent = text.slice(0, ++index);

            if (index >= text.length) {
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed]);

    return (
        <div className={styles.typewriter}>
            <pre aria-hidden="true">{text}</pre>
            <pre ref={ref} />
        </div>
    );
}
