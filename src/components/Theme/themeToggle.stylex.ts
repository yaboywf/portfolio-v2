import { colors, preferences, supports } from "../../theme.stylex";
import { create } from "@stylexjs/stylex";

export default create({
    container: {
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 5,
        display: "flex",
        gap: 8,
        borderWidth: 0,
        minWidth: 0,
        paddingBlock: 8,
        paddingInline: 8,
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        backgroundColor: colors.surfaceTranslucent,
        backdropFilter: {
            default: "blur(8px)",
            [preferences.reducedTransparency]: "none",
        },
    },

    button: {
        display: "grid",
        placeItems: "center",
        width: 32,
        height: 32,
        fontSize: 16,
        borderWidth: 0,
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        backgroundColor: "transparent",
        color: colors.text,
        cursor: "pointer",
        transitionProperty: "background-color, color",
        transitionDuration: "0.3s",
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    },

    selected: {
        backgroundColor: colors.accentLight,
        color: colors.textInverse,
    },
});
