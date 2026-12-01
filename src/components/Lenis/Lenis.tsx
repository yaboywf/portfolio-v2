import { setLenis } from "./smooth-scroll";
import { useEffect } from "preact/hooks";
import Lenis from "lenis";

export default function SmoothScroll() {
    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        let lenis: Lenis | null = null;

        const update = () => {
            lenis?.destroy();
            lenis = media.matches
                ? null
                : new Lenis({
                      duration: 1.2,
                      smoothWheel: true,
                      autoRaf: true,
                  });

            setLenis(lenis);
        };

        update();
        media.addEventListener("change", update);

        return () => {
            media.removeEventListener("change", update);
            lenis?.destroy();
            setLenis(null);
        };
    }, []);

    return null;
}
