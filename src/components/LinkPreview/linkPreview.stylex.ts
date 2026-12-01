import { colors, supports } from "../../theme.stylex";
import { create, keyframes } from "@stylexjs/stylex";

const fadeInDown = keyframes({
    from: {
        opacity: 0,
        transform: "translateY(-30px)",
    },
    to: {
        opacity: 1,
        transform: "translateY(0)",
    },
});

export default create({
    container: {
        width: 350,
        paddingBlock: 8,
        paddingInline: 8,
        backgroundColor: colors.surfaceLight,
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        display: "flex",
        flexDirection: "column",
        pointerEvents: "none",
        gap: 8,
        boxShadow: `0 0 5px 1px color-mix(in srgb, ${colors.text} 50%, transparent)`,
        position: "fixed",
        marginBottom: 16,
        positionArea: "top center",
        positionTryFallbacks: "flip-block",
        animationName: fadeInDown,
        animationDuration: "0.3s",
        animationTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        animationFillMode: "forwards",
    },

    picture: {
        width: "100%",
        flex: 1,
    },

    image: {
        width: "100%",
        objectFit: "cover",
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
    },

    title: {
        fontWeight: "bold",
        fontSize: 16,
    },

    description: {
        color: colors.textSecondary,
        fontSize: 12,
    },

    truncate: {
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
    },
});
