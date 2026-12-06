import { colors, supports } from "@/theme.stylex";
import { create } from "@stylexjs/stylex";

export default create({
    container: {
        paddingBlock: 16,
        paddingInline: 16,
        minWidth: 0,
        backgroundColor: colors.surface,
        color: colors.textInverse,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
    },

    calendar: {
        minWidth: 0,
        display: "flex",
        overflow: "auto",
        scrollbarColor: `${colors.surfaceLight} transparent`,
    },

    graph: {
        display: "block",
        flexShrink: 0,
        marginInline: "auto",
    },

    title: {
        fontSize: 16,
        fontWeight: "bold",
    },

    footer: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 8,
        fontSize: 14,
    },

    legend: {
        display: "flex",
        alignItems: "center",
        gap: 8,
    },
});
