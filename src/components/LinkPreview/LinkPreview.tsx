import styles from "./linkPreview.stylex";
import "@stylexjs/stylex";

type Props = {
    jxl: string;
    webp: string;
    title: string;
    link: string;
    anchorName: string;
};

const LinkPreview = ({ jxl, webp, title, link, anchorName }: Props) => (
    <div sx={styles.container} style={{ positionAnchor: anchorName }}>
        <picture sx={styles.picture}>
            <source srcSet={jxl} type="image/jxl" />
            <img
                sx={styles.image}
                src={webp}
                alt={title}
                loading="lazy"
                decoding="async"
            />
        </picture>
        <p sx={[styles.title, styles.truncate]}>{title}</p>
        <p sx={[styles.description, styles.truncate]}>{link}</p>
    </div>
);

export default LinkPreview;
