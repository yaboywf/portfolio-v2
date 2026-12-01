import { defineVars, defineConsts, create } from "@stylexjs/stylex";

export const colors = defineVars({
    accent: "light-dark(#5227ff, #9275ff)",
    accentLight: "light-dark(#654ad1, #392864)",

    surface: "light-dark(#291754, #211b32)",
    surfaceSecondary: "light-dark(#3e2e65, #30283f)",
    surfaceLight: "light-dark(#f2f0ef, #121212)",

    surfaceTranslucent: {
        default: "light-dark(rgb(239 239 239 / 70%), rgb(34 34 34 / 70%))",
        "@media (prefers-reduced-transparency: reduce)":
            "light-dark(#efefef, #2c2c2c)",
    },

    text: "light-dark(#000000, #ffffff)",
    textSecondary: "light-dark(grey, #aaaaaa)",
    textInverse: "#ffffff",

    terminalRed: "#ff605c",
    terminalYellow: "#ffbd44",
    terminalGreen: "#00ca4e",
});

export const breakpoints = defineConsts({
    mobileSmall: "@media screen and (width <= 300px)",
    mobile: "@media screen and (width <= 400px)",
    tablet: "@media screen and (width <= 600px)",
    desktopSmall: "@media screen and (width <= 800px)",
});

export const supports = defineConsts({
    squircle: "@supports (corner-shape: squircle)",
});

export const utilities = create({
    grid: (size: number) => ({
        display: "grid",
        gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${size}px), 1fr))`,
    }),
});

export const preferences = defineConsts({
    reducedTransparency: "@media (prefers-reduced-transparency: reduce)",
});
