import { Icon } from "@yaboywf/font-subsetter/solid/stylex";
import { createSignal, onSettled, Show } from "solid-js";
import LinkPreview from "../LinkPreview/LinkPreview";
import Certificates from "./certificate.json";
import styles from "./certificate.stylex";

const jxlImages = import.meta.glob("../../assets/certs/*.webp", {
    eager: true,
    query: "?format=jxl",
    import: "default",
}) as Record<string, string>;

const webpImages = import.meta.glob("../../assets/certs/*.webp", {
    eager: true,
    query: "?format=webp",
    import: "default",
}) as Record<string, string>;

const getImage = (images: Record<string, string>, filename: string) => images[`../../assets/certs/${filename}`];

const previewJxl = import.meta.glob("../../assets/previews/*.{jpg,jpeg,png,webp}", {
    eager: true,
    query: "?format=jxl",
    import: "default",
}) as Record<string, string>;

const previewWebp = import.meta.glob("../../assets/previews/*.{jpg,jpeg,png,webp}", {
    eager: true,
    query: "?format=webp",
    import: "default",
}) as Record<string, string>;

const getPreview = (images: Record<string, string>, path: string) => images[`../../assets${path}`];

type HoveredLink = {
    certificate: (typeof Certificates)[number];
    anchorName: string;
};

export default function Certificate() {
    const [hoveredLink, setHoveredLink] = createSignal<HoveredLink | null>(null);
    const [collapsed, setCollapsed] = createSignal(true);
    const [animated, setAnimated] = createSignal(false);

    let ref: HTMLDivElement | null = null;

    onSettled(() => {
        if (!ref) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setAnimated(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.2,
            },
        );

        observer.observe(ref);

        return () => observer.disconnect();
    });

    const showPreview = (event: MouseEvent | FocusEvent) => {
        const anchor = (event.target as Element).closest<HTMLAnchorElement>("a[data-index]");

        if (!anchor || anchor.contains(event.relatedTarget as Node)) return;

        const index = Number(anchor.dataset.index);
        const certificate = Certificates.at(index);

        if (!certificate) return;

        setHoveredLink({
            certificate,
            anchorName: `--certificate-${index}`,
        });
    };

    const hidePreview = (event: MouseEvent | FocusEvent) => {
        const anchor = (event.target as Element).closest<HTMLAnchorElement>("a[data-index]");

        if (!anchor || anchor.contains(event.relatedTarget as Node)) return;

        setHoveredLink(null);
    };

    return (
        <div sx={styles.container}>
            <Icon style="regular" icon="file-certificate" sx={styles.icon} />
            <h2 sx={styles.title}>Certificates</h2>

            <div
                ref={(element) => {
                    ref = element;
                }}
                sx={[styles.list, !collapsed() && styles.expanded]}
                // oxlint-disable-next-line jsx-a11y/mouse-events-have-key-events
                onMouseOver={showPreview}
                // oxlint-disable-next-line jsx-a11y/mouse-events-have-key-events
                onMouseOut={hidePreview}
                onFocusIn={showPreview}
                onFocusOut={hidePreview}
            >
                {Certificates.map((cert, index) => (
                    <div sx={[styles.item, animated() && styles.animate]} style={{ "transition-delay": `${index * 0.1}s` }}>
                        <picture sx={styles.picture}>
                            <source srcset={getImage(jxlImages, cert.image)} type="image/jxl" />

                            <img sx={styles.image} src={getImage(webpImages, cert.image)} alt={cert.title} width={50} height={50} loading="lazy" decoding="async" />
                        </picture>

                        {/* oxlint-disable-next-line jsx-a11y/heading-has-content */}
                        <h3 sx={styles.certificateTitle} textContent={cert.title} />
                        <p sx={styles.issuer} textContent={cert.issuer} />

                        <a
                            sx={styles.link}
                            href={cert.link}
                            data-index={index}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ "anchor-name": `--certificate-${index}` }}
                            aria-label={`View ${cert.title} certificate`}
                        >
                            <Icon style="regular" icon="arrow-up-right-from-square" />
                        </a>
                    </div>
                ))}
            </div>

            <button
                type="button"
                sx={styles.button}
                aria-expanded={collapsed() ? "false" : "true"}
                aria-label={collapsed() ? "Show More Certificates" : "Show Less Certificates"}
                onClick={() => setCollapsed((prev) => !prev)}
                textContent={collapsed() ? "Show More" : "Show Less"}
            />

            <Show when={hoveredLink()} keyed>
                {(hovered) => (
                    <LinkPreview
                        jxl={getPreview(previewJxl, hovered.certificate.preview)}
                        webp={getPreview(previewWebp, hovered.certificate.preview)}
                        title={hovered.certificate.title}
                        link={hovered.certificate.link}
                        anchorName={hovered.anchorName}
                    />
                )}
            </Show>
        </div>
    );
}
