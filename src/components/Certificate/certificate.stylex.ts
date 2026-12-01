import { colors, breakpoints, supports, preferences } from "../../theme.stylex";
import { create } from "@stylexjs/stylex";

export default create({
    container: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginBlock: 80,
        marginInline: "auto",
        width: "80vw",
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
        color: colors.text,
    },

    button: {
        fontSize: 16,
        paddingBlock: 8,
        paddingInline: 16,
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        backgroundColor: colors.accent,
        color: colors.textInverse,
        borderColor: "transparent",
        cursor: "pointer",
        transitionProperty: "scale",
        transitionDuration: "0.3s",
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        scale: {
            default: 1,
            ":hover": 1.03,
        },
    },

    list: {
        display: "flex",
        flexDirection: "column",
        gap: 16,
        marginBottom: 16,
        paddingBlock: 8,
        paddingInline: 16,
        overflow: "hidden",
        maxHeight: 350,
        maskImage: {
            default: "linear-gradient(to bottom, black calc(100% - 150px), transparent 100%)",
            [preferences.reducedTransparency]: "none",
        },
        transitionProperty: "mask-image, max-height",
        transitionDuration: "0.8s",
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    },

    expanded: {
        maxHeight: 1000,
        maskImage: {
            default: "linear-gradient(to bottom, black 100%, transparent 100%)",
            [preferences.reducedTransparency]: "none",
        },
    },

    item: {
        display: "grid",
        backgroundColor: colors.surfaceTranslucent,
        backdropFilter: {
            default: "blur(8px)",
            [preferences.reducedTransparency]: "none",
        },
        paddingBlock: 8,
        paddingInline: 16,
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        gridTemplateColumns: "auto 1fr auto",
        gridTemplateAreas: '"image title link" "image issuer link"',
        gap: 8,
        transform: "translateX(-80%)",
        alignItems: "center",
        transitionProperty: "transform, scale",
        transitionDuration: "0.8s, 0.3s",
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        scale: {
            default: 1,
            ":hover": 1.03,
        },
    },

    animate: {
        transform: "none",
    },

    picture: {
        gridArea: "image",
        aspectRatio: 1,
        width: 48,
    },

    image: {
        width: "100%",
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
    },

    certificateTitle: {
        gridArea: "title",
        fontWeight: "bold",
        color: colors.text,
    },

    issuer: {
        gridArea: "issuer",
        color: colors.textSecondary,
    },

    link: {
        gridArea: "link",
        color: colors.text,
    },
});
