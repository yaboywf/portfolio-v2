import { colors, breakpoints, supports, preferences } from "../../theme.stylex";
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

const fadeInUp = keyframes({
    from: {
        opacity: 0,
        transform: "translateY(100%)",
    },
    to: {
        opacity: 1,
        transform: "translateY(0)",
    },
});

const fadeIn = keyframes({
    from: { opacity: 0 },
    to: { opacity: 1 },
});

export default create({
    container: {
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "row-reverse",
        alignItems: "end",
        justifyContent: "center",
        paddingInline: "5vw",
    },

    picture: {
        zIndex: 2,
    },

    pfp: {
        height: "70vh",
        aspectRatio: "1",
        flexShrink: 0,
        objectFit: "contain",
        zIndex: 3,
        animationName: fadeInUp,
        animationDuration: "0.8s",
        animationTimingFunction: "ease-in-out",
        animationFillMode: "forwards",
    },

    subHeading: {
        textAlign: "center",
        anchorName: "--sub-heading",
        color: colors.accent,
        fontWeight: "bold",
        fontSize: "max(3vw, 32px)",
        position: "absolute",
        top: "5%",
        left: "50%",
        translate: "-50% 0",
        animationName: fadeInDown,
        animationDuration: "0.8s",
        animationTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        animationFillMode: "forwards",
    },

    heading: {
        display: "flex",
        fontWeight: "bold",
        positionArea: "bottom center",
        positionAnchor: "--sub-heading",
        position: "absolute",
        fontSize: "max(8vw, 64px)",
        textAlign: "center",
        letterSpacing: {
            default: 15,
            [breakpoints.tablet]: 5,
        },
        top: "calc(anchor(center) + 24px)",
        whiteSpace: "nowrap",
        left: "50%",
        translate: "-50% 0",
        flexWrap: {
            default: null,
            [breakpoints.tablet]: "wrap",
        },
        justifyContent: {
            default: null,
            [breakpoints.tablet]: "center",
        },
        animationName: fadeInDown,
        animationDuration: "0.8s",
        animationTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        animationFillMode: "forwards",
        color: colors.text,
    },

    headingOutline: {
        color: "transparent",
        WebkitTextStroke: `4px ${colors.text}`,
    },

    bio: {
        display: "flex",
        gap: 8,
        flexDirection: "column",
        position: "absolute",

        top: {
            default: "45%",
            [breakpoints.tablet]: "80%",
        },
        left: {
            default: "5%",
            [breakpoints.tablet]: "50%",
        },
        zIndex: {
            default: 4,
            [breakpoints.tablet]: 3,
        },
        width: {
            default: "30vw",
            [breakpoints.tablet]: "80vw",
        },

        alignItems: {
            default: null,
            [breakpoints.tablet]: "center",
        },
        boxShadow: {
            default: null,
            [breakpoints.tablet]: {
                default: `0 0 10px color-mix(in srgb, ${colors.textInverse} 70%, transparent)`,
                [preferences.reducedTransparency]: "none",
            },
        },
        backgroundColor: {
            default: null,
            [breakpoints.tablet]: `color-mix(in srgb, ${colors.textInverse} 70%, transparent)`,
            [preferences.reducedTransparency]: colors.textInverse,
        },
        backdropFilter: {
            default: null,
            [breakpoints.tablet]: {
                default: "blur(8px)",
                [preferences.reducedTransparency]: "none",
            },
        },
        paddingBlock: {
            default: null,
            [breakpoints.tablet]: 16,
        },
        paddingInline: {
            default: null,
            [breakpoints.tablet]: 16,
        },
        borderRadius: {
            default: 16,
            [supports.squircle]: 24,
        },
        cornerShape: {
            default: null,
            [breakpoints.tablet]: {
                default: null,
                [supports.squircle]: "squircle",
            },
        },
        positionAnchor: {
            default: null,
            [breakpoints.tablet]: "none",
        },
        transform: {
            default: null,
            [breakpoints.tablet]: "translate(-50%, -50%)",
        },

        animationName: {
            default: fadeInUp,
            [breakpoints.tablet]: fadeIn,
        },
        animationDuration: "0.8s",
        animationTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        animationFillMode: "forwards",
    },

    bioText: {
        lineHeight: 1.5,
        fontSize: 16,
        color: colors.text,
        marginBottom: 16,
    },

    socials: {
        display: "flex",
        flexWrap: "wrap",
        gap: 16,
        justifyContent: {
            default: null,
            [breakpoints.tablet]: "center",
        },
        marginBottom: 16,
    },

    socialLink: {
        color: "inherit",
    },

    socialIcon: {
        fontSize: 24,
        cursor: "pointer",
        transitionProperty: "scale, color",
        transitionDuration: "0.3s",
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        scale: {
            default: null,
            ":hover": 1.03,
        },
        color: {
            default: colors.text,
            ":hover": colors.accent,
        },
    },

    button: {
        width: "max-content",
        paddingBlock: 8,
        paddingInline: 16,
        border: "none",
        textAlign: "center",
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
        textDecoration: "none",
        fontWeight: "bold",
        cursor: "pointer",
        transitionProperty: "scale",
        transitionDuration: "0.3s",
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        scale: {
            default: null,
            ":hover": 1.03,
        },
    },

    backgroundShade: {
        position: "absolute",
        width: "64vw",
        aspectRatio: "2 / 1",
        borderRadius: "800px 800px 0 0",
        backgroundImage: {
            default: `radial-gradient(
                circle 32vw at 50% 100%,
                ${colors.accent} 0%,
                transparent 100%
            )`,
            [preferences.reducedTransparency]: "none",
        },
    },
});
