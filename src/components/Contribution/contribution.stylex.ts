import { colors, supports } from "../../theme.stylex";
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
        justifyContent: "center",
        scrollbarColor: `${colors.surfaceLight} transparent`,
    },

    title: {
        fontSize: 16,
        fontWeight: "bold",
    },
});
