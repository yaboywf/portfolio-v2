import { hydrate, render, renderToString, generateHydrationScript } from "@solidjs/web";
import Certificate from "./components/Certificate/Certificate";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer/Footer";
import Intro from "./components/Introduction/Intro";
import SmoothScroll from "./components/Lenis/Lenis";
import Project from "./components/Project/Project";
import Techstack from "./components/Techstack/Techstack";
import ThemeToggle from "./components/Theme/ThemeToggle";
import styles from "./global.stylex";
import "./general.css";
import "./icons.min.css";

function App() {
    return (
        <>
            <div sx={styles.background} />
            <SmoothScroll />
            <ThemeToggle />
            <main sx={styles.main}>
                <Intro />
                <Techstack />
                <Certificate />
                <Experience />
                <Project />
                <Footer />
            </main>
        </>
    );
}

if (typeof window !== "undefined") {
    const root = document.getElementById("app");

    if (!root) {
        throw new Error("Missing application root");
    }

    if (root.hasChildNodes()) {
        hydrate(() => <App />, root);
    } else {
        render(() => <App />, root);
    }
}

export function prerender() {
    return {
        html: renderToString(() => <App />),
        hydrationScript: generateHydrationScript(),
    };
}
