import { colors, supports, preferences, breakpoints } from "../../theme.stylex";
import { create } from "@stylexjs/stylex";

const MOBILE = breakpoints.tablet;
const REDUCED_TRANSPARENCY = preferences.reducedTransparency;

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
    heading: {
        fontSize: {
            default: 48,
            [breakpoints.mobile]: "16vw",
        },
        textAlign: "center",
        marginBottom: 16,
        color: colors.text,
    },
    grid: {
        display: {
            default: "grid",
            [MOBILE]: "flex",
        },
        gridTemplateColumns: "repeat(6, 1fr)",
        gridAutoRows: 120,
        flexDirection: "column",
        gap: 16,
    },
    overlay: {
        width: "100vw",
        height: "100vh",
        zIndex: 2,
        userSelect: "none",
        top: 0,
        left: 0,
        position: "fixed",
        backgroundColor: {
            default: "rgba(0, 0, 0, 0.5)",
            [REDUCED_TRANSPARENCY]: "#222",
        },
        backdropFilter: {
            default: "blur(8px)",
            [REDUCED_TRANSPARENCY]: "none",
        },
    },
    card: {
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        containerType: {
            default: "size",
            [MOBILE]: "inline-size",
        },
        paddingInline: {
            default: "clamp(2px, 1cqw, 24px)",
            [MOBILE]: 16,
        },
        paddingBlock: {
            default: "clamp(2px, 1cqw, 24px)",
            [MOBILE]: 16,
        },
        color: colors.textInverse,
        transitionProperty: "scale",
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        transitionDuration: "0.3s",
        display: "flex",
        textAlign: "left",
        cursor: "pointer",
        borderWidth: 0,
        backgroundImage: `linear-gradient(
            to bottom right,
            ${colors.accentLight} 50%,
            color-mix(in srgb, ${colors.accentLight} 65%, ${colors.accent}) 85%
        )`,
        boxShadow: `5px 5px 15px color-mix(in srgb, ${colors.accentLight} 30%, transparent)`,
        scale: {
            default: 1,
            ":hover": {
                default: 1.03,
                [MOBILE]: 1,
            },
        },
        width: {
            default: null,
            [MOBILE]: "100%",
        },
        minHeight: {
            default: null,
            [MOBILE]: 140,
        },
        flexDirection: {
            default: null,
            [MOBILE]: "column",
        },
        scrollbarColor: `${colors.surfaceLight} transparent`,
    },
    placement: (column: string, row: string) => ({
        gridColumn: {
            default: column,
            [MOBILE]: "auto",
        },
        gridRow: {
            default: row,
            [MOBILE]: "auto",
        },
    }),
    anchor: (name: string) => ({
        anchorName: name,
    }),
    hidden: {
        opacity: 0,
    },
    cardTitle: {
        fontSize: {
            default: "clamp(12px, 8cqw, 32px)",
            [MOBILE]: 16,
        },
        fontWeight: "bold",
    },
    cardPicture: {
        display: {
            default: "none",
            [MOBILE]: "block",
        },
    },
    cardImage: {
        display: "block",
        width: "100%",
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        marginBottom: 16,
        maxHeight: 200,
        objectFit: "cover",
    },
    detail: {
        zIndex: 3,
        position: "fixed",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        left: "anchor(left)",
        top: "anchor(top)",
        width: "anchor-size(width)",
        height: "anchor-size(height)",
        minHeight: 0,
        overflow: "hidden",
        cursor: "default",
        scale: {
            default: 1,
            ":hover": 1,
        },
        transitionProperty: "top, left, width, height, translate, overflow-y",
        transitionDuration: "0.3s, 0.3s, 0.3s, 0.3s, 0.3s, 0s",
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        transitionBehavior: "allow-discrete",
    },
    detailOpen: {
        top: "50%",
        left: "50%",
        translate: "-50% -50%",
        width: {
            default: "60vw",
            [breakpoints.desktopSmall]: "80vw",
        },
        backgroundImage: "none",
        backgroundColor: colors.surface,
        height: "80vh",
        paddingBlock: 16,
        paddingInline: 16,
        overflowY: "auto",
        transitionBehavior: "allow-discrete",
        transitionDelay: "0s, 0s, 0s, 0s, 0s, 0.3s",
    },
    detailAnchor: (name: string) => ({
        positionAnchor: name,
    }),
    detailContent: {
        opacity: 0,
        transitionDuration: "0.3s",
        transitionTimingFunction: "ease-in-out",
        transitionProperty: "opacity",
    },
    detailContentVisible: {
        opacity: 1,
    },
    detailTitle: {
        fontSize: {
            default: 32,
            [MOBILE]: 24,
        },
    },
    techstack: {
        display: "flex",
        gap: 8,
        gridColumn: "span 2",
        flexWrap: "wrap",
    },
    techstackItem: {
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
        fontSize: 12,
        backgroundColor: colors.surfaceSecondary,
        color: colors.textInverse,
    },
    information: {
        display: "flex",
        flexDirection: {
            default: "column",
            [MOBILE]: "column",
        },
        gap: 16,
    },
    detailPicture: {
        flex: 1,
        flexShrink: 0,
        display: "flex",
        maxHeight: {
            default: 500,
            [MOBILE]: 250,
        },
        overflow: "clip",
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
    },
    detailSection: {
        backgroundColor: colors.surfaceSecondary,
        paddingInline: 16,
        paddingBlock: 16,
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        display: "flex",
        flexDirection: "column",
        gap: 8,
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        color: colors.textInverse,
    },
    detailSectionTitle: {
        fontWeight: "bold",
    },
    detailSectionList: {
        paddingInline: 16,
    },
    detailSectionItem: {
        lineHeight: 1.5,
    },
    detailImage: {
        width: "100%",
        objectFit: "contain",
    },
    description: {
        lineHeight: 1.5,
        fontSize: 16,
    },
    links: {
        position: "absolute",
        right: 16,
        top: 16,
        display: "flex",
        gap: 8,
    },
    button: {
        paddingBlock: 8,
        paddingInline: 16,
        backgroundColor: colors.surfaceSecondary,
        color: colors.textInverse,
        borderWidth: 0,
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [supports.squircle]: "squircle",
        },
        transitionProperty: "scale",
        transitionDuration: "0.3s",
        cursor: "pointer",
        scale: {
            default: 1,
            ":hover": 1.03,
        },
    },
    link: {
        textDecoration: "none",
        color: "inherit",
    },
});
