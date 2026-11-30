import { Icon } from "@yaboywf/font-subsetter/react";
import { useEffect, useRef, useState } from "preact/hooks";
import LinkPreview from "../LinkPreview/LinkPreview";
import Certificates from "./certificate.json";
import styles from "./certificate.module.css";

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

const Certificate = () => {
    const [hoveredLink, setHoveredLink] = useState<HoveredLink | null>(null);
    const [collapsed, setCollapsed] = useState<boolean>(true);
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.classList.add(styles.animate);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.2,
            },
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    const showPreview = (event: MouseEvent | FocusEvent) => {
        const anchor = (event.target as Element).closest<HTMLAnchorElement>("a[data-index]");

        if (!anchor || anchor.contains(event.relatedTarget as Node)) return;

        const index = Number(anchor.dataset.index);

        setHoveredLink({
            certificate: Certificates.at(index)!,
            anchorName: `--certificate-${index}`,
        });
    };

    const hidePreview = (event: MouseEvent | FocusEvent) => {
        const anchor = (event.target as Element).closest<HTMLAnchorElement>("a[data-index]");

        if (!anchor || anchor.contains(event.relatedTarget as Node)) return;

        setHoveredLink(null);
    };

    return (
        <div className={styles.certificate_container}>
            <Icon style="regular" icon="file-certificate" />
            <h2>Certificates</h2>

            <div
                className={styles.certificate_list}
                ref={ref}
                data-collapsed={collapsed}
                // oxlint-disable-next-line jsx-a11y/mouse-events-have-key-events
                onMouseOver={showPreview}
                // oxlint-disable-next-line jsx-a11y/mouse-events-have-key-events
                onMouseOut={hidePreview}
                onFocusIn={showPreview}
                onFocusOut={hidePreview}
            >
                {Certificates.map((cert, index) => (
                    <div key={index} className={`${styles.certificate_item}`} style={{ transitionDelay: `${index * 0.1}s` }}>
                        <picture>
                            <source srcSet={getImage(jxlImages, cert.image)} type="image/jxl" />
                            <img src={getImage(webpImages, cert.image)} alt={cert.title} width={50} height={50} loading="lazy" decoding="async" />
                        </picture>

                        <h3>{cert.title}</h3>
                        <p>{cert.issuer}</p>
                        <a
                            href={cert.link}
                            data-index={index}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ anchorName: `--certificate-${index}` }}
                            aria-label={`View ${cert.title} certificate`}
                        >
                            <Icon style="regular" icon="arrow-up-right-from-square" />
                        </a>
                    </div>
                ))}
            </div>

            <button onClick={() => setCollapsed((prev) => !prev)}>Show {collapsed ? "More" : "Less"}</button>

            {hoveredLink && (
                <LinkPreview
                    key={hoveredLink.anchorName}
                    jxl={getPreview(previewJxl, hoveredLink.certificate.preview)}
                    webp={getPreview(previewWebp, hoveredLink.certificate.preview)}
                    title={hoveredLink.certificate.title}
                    link={hoveredLink.certificate.link}
                    anchorName={hoveredLink.anchorName}
                />
            )}
        </div>
    );
};

export default Certificate;
