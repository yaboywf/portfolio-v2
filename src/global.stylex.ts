import { colors } from "./theme.stylex";
import { create } from "@stylexjs/stylex";

export default create({
    background: {
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        position: "fixed",
        backgroundColor: colors.surfaceLight,
        backgroundImage: `
            linear-gradient(color-mix(in srgb, ${colors.text} 3%, transparent) 1px, transparent 1px),
            linear-gradient(90deg, color-mix(in srgb, ${colors.text} 3%, transparent) 1px, transparent 1px)
        `,
        backgroundSize: "32px 32px",
    },

    main: {
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        overflow: "hidden",
    },
});
