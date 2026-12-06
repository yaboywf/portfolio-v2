import type { StyleXStyles } from "@stylexjs/stylex";

declare module "@solidjs/web" {
    namespace JSX {
        interface HTMLAttributes<T> {
            sx?: StyleXStyles;
        }

        interface SVGAttributes<T> {
            sx?: StyleXStyles;
        }
    }
}