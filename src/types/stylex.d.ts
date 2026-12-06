import type { StyleXStyles } from "@stylexjs/stylex";

declare module "preact" {
    interface PreactDOMAttributes {
        sx?: StyleXStyles;
    }
}