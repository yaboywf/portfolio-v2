import { colors, breakpoints, supports } from "../../theme.stylex";
import { create } from "@stylexjs/stylex";

export default create({
    container: {
        width: "80vw",
        marginBlock: 80,
        marginInline: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 16,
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
        marginBottom: 16,
        color: colors.text
    },

    grid: {
        gap: 16,
    },

    group: {
        paddingBlock: 16,
        paddingInline: 16,
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        backgroundColor: colors.surface,
        color: colors.textInverse,
        opacity: 0,
        transform: "translateY(-80px)",
        transitionProperty: "opacity, transform",
        transitionDuration: "0.3s",
        transitionTimingFunction: "ease-in-out, cubic-bezier(0.34, 1.56, 0.64, 1)",
    },

    animate: {
        opacity: 1,
        transform: "none",
    },

    header: {
        display: "flex",
        gap: 8,
        alignItems: "center",
        fontSize: 16,
        marginBottom: 16,
    },

    items: {
        gap: 8,
    },

    item: {
        paddingBlock: 8,
        paddingInline: 8,
        display: "flex",
        gap: 8,
        alignItems: "center",
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        backgroundColor: colors.surfaceSecondary,
    },

    iconPlaceholder: {
        display: "inline-block",
        width: 24,
        aspectRatio: 1,
    },

    truncate: {
        overflow: {
            default: null,
            [breakpoints.mobileSmall]: "hidden",
        },
        whiteSpace: {
            default: null,
            [breakpoints.mobileSmall]: "nowrap",
        },
        textOverflow: {
            default: null,
            [breakpoints.mobileSmall]: "ellipsis",
        },
    },
});
