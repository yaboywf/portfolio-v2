import { colors, breakpoints, supports } from "../../theme.stylex";
import { create } from "@stylexjs/stylex";

export default create({
    container: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        width: "80vw",
        marginBlock: 80,
        marginInline: "auto",
    },

    icon: {
        fontSize: {
            default: 32,
            [breakpoints.mobile]: "16vw",
        },
        color: colors.accent,
        textAlign: "center",
    },

    title: {
        fontWeight: "bold",
        fontSize: {
            default: 48,
            [breakpoints.mobile]: "16vw",
        },
        textAlign: "center",
        color: colors.text,
    },

    terminal: {
        width: "100%",
        minHeight: 300,
        backgroundColor: colors.surface,
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        overflow: "clip",
    },

    terminalHeader: {
        backgroundColor: colors.surfaceSecondary,
        color: colors.textInverse,
        fontWeight: "bold",
        display: "flex",
        alignItems: "center",
        gap: 8,
        paddingBlock: 8,
        paddingInline: 16,
    },

    circle: {
        width: 16,
        aspectRatio: 1,
        borderRadius: "50%",
    },

    red: {
        backgroundColor: colors.terminalRed,
    },

    yellow: {
        backgroundColor: colors.terminalYellow,
    },

    green: {
        backgroundColor: colors.terminalGreen,
    },

    terminalBody: {
        whiteSpace: "pre-wrap",
        color: colors.terminalGreen,
        fontFamily: "monospace",
        paddingBlock: 16,
        paddingInline: 16,
        overflowY: "auto",
    },

    terminalSpan: {
        color: colors.textInverse,
    },

    terminalPre: {
        font: "inherit",
        lineHeight: 1.5,
        whiteSpace: "pre-wrap",
        overflowWrap: "anywhere",
    },

    typewriter: {
        display: "grid",
    },

    typewriterPre: {
        gridArea: "1 / 1",
    },

    typewriterPlaceholder: {
        visibility: "hidden",
        pointerEvents: "none",
    },
});
