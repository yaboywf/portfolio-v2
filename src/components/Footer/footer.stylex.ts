import { create } from "@stylexjs/stylex";
import { colors, breakpoints } from "../../theme.stylex";

export default create({
    footer: {
        color: colors.textSecondary,
        display: "grid",
        gridTemplateColumns: {
            default: "auto auto",
            [breakpoints.tablet]: "auto",
        },
        justifyContent: {
            default: "space-between",
            [breakpoints.tablet]: "center",
        },
        alignItems: "center",
        width: "80vw",
        marginBottom: 16,
        marginInline: "auto",
        gap: {
            default: null,
            [breakpoints.tablet]: 16,
        },
        textAlign: {
            default: null,
            [breakpoints.tablet]: "center",
        },
    },
});