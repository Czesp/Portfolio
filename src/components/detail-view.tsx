"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  Code2,
  Download,
  FileText,
  Image as ImageIcon,
  Maximize2,
  X,
} from "lucide-react";
import type { GalleryItem, PortfolioEntry } from "@/data/portfolio";
import DetailVisual from "./detail-visual";
import styles from "./detail-view.module.css";

const StlViewer = dynamic(() => import("./stl-viewer"), {
  ssr: false,
  loading: () => <div className={styles.previewMessage}>Preparing the 3D inspection view…</div>,
});

type Attachment = PortfolioEntry["attachments"][number];

function AttachmentIcon({ type }: { type: Attachment["type"] }) {
  if (type === "image") return <ImageIcon size={18} aria-hidden="true" />;
  if (type === "stl" || type === "cad") return <Box size={18} aria-hidden="true" />;
  return <FileText size={18} aria-hidden="true" />;
}

function AttachmentPreview({ attachment }: { attachment: Attachment }) {
  return (
    <div className={styles.attachmentPreview}>
      <div className={styles.previewHeader}>
        <span><AttachmentIcon type={attachment.type} /> {attachment.label}</span>
        <a href={encodeURI(attachment.url)} target="_blank" rel="noreferrer" aria-label={`Open ${attachment.label}`}>
          <Download size={16} aria-hidden="true" /><span>Open file</span>
        </a>
      </div>
      {attachment.type === "image" ? (
        <div className={styles.imagePreview}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={encodeURI(attachment.url)} alt={attachment.label} />
        </div>
      ) : attachment.type === "pdf" ? (
        <div className={styles.pdfPreview}>
          <iframe src={encodeURI(attachment.url)} title={`PDF: ${attachment.label}`} />
          <p>If the document does not appear, use <a href={encodeURI(attachment.url)} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={13} aria-hidden="true" /></a>.</p>
        </div>
      ) : attachment.type === "stl" ? (
        <StlViewer key={attachment.url} url={encodeURI(attachment.url)} label={attachment.label} />
      ) : (
        <div className={styles.previewMessage}>
          <AttachmentIcon type={attachment.type} />
          <h3>{attachment.type === "presentation" ? "Inside the presentation" : "Explore the engineering file"}</h3>
          <p>{attachment.type === "presentation"
            ? "Download this presentation to view its slides in PowerPoint or another compatible app."
            : "Download this file to inspect it in a compatible CAD application. STL files can be previewed here in 3D."}</p>
          <a className={styles.fileButton} href={encodeURI(attachment.url)} target="_blank" rel="noreferrer">
            Open {attachment.type === "presentation" ? "presentation" : "CAD file"}<ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}

function MediaGrid({
  items,
  fallbackAlt,
  onSelectImage,
}: {
  items: GalleryItem[];
  fallbackAlt: string;
  onSelectImage: (item: GalleryItem) => void;
}) {
  return (
    <div className={styles.galleryGrid}>
      {items.map((item, index) => (
        <figure className={styles.galleryCard} key={`${item.src}-${index}`}>
          {item.type === "image" ? (
            <button
              type="button"
              className={styles.galleryImageButton}
              onClick={() => onSelectImage(item)}
              aria-label={`View full size: ${item.caption ?? item.alt ?? fallbackAlt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={encodeURI(item.src)} alt={item.alt ?? item.caption ?? fallbackAlt} />
              <span className={styles.galleryZoom}><Maximize2 size={15} aria-hidden="true" /></span>
            </button>
          ) : item.type === "video" ? (
            <div className={styles.galleryVideoWrap}>
              <video src={encodeURI(item.src)} controls playsInline preload="metadata" />
            </div>
          ) : (
            <div className={styles.galleryStlWrap}>
              <StlViewer url={encodeURI(item.src)} label={item.caption ?? fallbackAlt} />
            </div>
          )}
          {item.caption && <figcaption className={styles.galleryCaption}>{item.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export default function DetailView({ entry, kind }: { entry: PortfolioEntry; kind: "project" | "experience" }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const attachment = entry.attachments[selectedIndex];
  const subprojects = entry.subprojects ?? [];
  const gallery = entry.gallery ?? [];
  const sectionName = kind === "project" ? "projects" : "experience";
  const showHeroPhoto = Boolean(entry.heroImage && !heroImgFailed);

  let sectionNum = 0;
  const nextSectionNum = () => `${String(++sectionNum).padStart(2, "0")} /`;

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxItem(null);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.wordmark} aria-label="Prashant Bhattarai home">PB<span>.</span></Link>
        <span className={styles.headerLabel}>MECHANICAL ENGINEERING / SELECTED WORK</span>
        <Link href={`/#${sectionName}`} className={styles.backLink}><ArrowLeft size={16} aria-hidden="true" />Back to {sectionName}</Link>
      </header>

      <section className={styles.hero} aria-labelledby="entry-title">
        <div className={styles.heroEyebrow}>{kind === "project" ? "PROJECT" : "EXPERIENCE"}<span className={styles.heroCategory}>{entry.category}</span></div>
        <div className={styles.heroGrid}>
          <div>
            <h1 id="entry-title">{entry.title}<span className={styles.lime}>.</span></h1>
            <p className={styles.heroSummary}>{entry.summary}</p>
          </div>
          <figure className={styles.drawing} data-detail-visual={entry.slug}>
            <div className={styles.visualCover}>
              {showHeroPhoto && entry.heroImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={encodeURI(entry.heroImage.src)}
                  alt={entry.heroImage.alt}
                  className={styles.heroPhoto}
                  onError={() => setHeroImgFailed(true)}
                />
              ) : (
                <DetailVisual slug={entry.slug} />
              )}
            </div>
            <figcaption className={styles.drawingCaption}>
              <span>{entry.category}</span>
              <span>{showHeroPhoto && entry.heroImage?.caption ? entry.heroImage.caption : "System schematic"}</span>
            </figcaption>
          </figure>
        </div>
        <div className={styles.heroFooter}>
          <span>{entry.organization}</span>
          {entry.period && <span className={styles.heroPeriod}>{entry.period}</span>}
        </div>
      </section>

      <div className={styles.body}>
        <aside className={styles.sidebar} aria-label="Entry information">
          <span className={styles.sidebarLabel}>{kind === "project" ? "PROJECT INFORMATION" : "EXPERIENCE"}</span>
          <dl>
            <div><dt>{kind === "project" ? "Context" : "Organization"}</dt><dd>{entry.organization}</dd></div>
            {entry.period && <div><dt>Period</dt><dd>{entry.period}</dd></div>}
            <div><dt>Discipline</dt><dd>{entry.category}</dd></div>
          </dl>
          {entry.skills.length > 0 && <div className={styles.skills}><h2>Tools &amp; skills</h2><ul>{entry.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>}
          {entry.repos && entry.repos.length > 0 && (
            <div className={styles.repos}>
              <h2>Source code</h2>
              <ul>
                {entry.repos.map((repo) => (
                  <li key={repo.url}>
                    <a href={repo.url} target="_blank" rel="noreferrer" className={styles.repoLink}>
                      <span><Code2 size={15} aria-hidden="true" />{repo.label}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link className={styles.contactLink} href="/#contact">Get in touch<ArrowUpRight size={17} aria-hidden="true" /></Link>
        </aside>

        <div className={styles.content}>
          {subprojects.length > 0 ? (
            <section className={styles.subprojectsSection} aria-labelledby="subprojects-title">
              <div className={styles.sectionHeading}>
                <span>{nextSectionNum()}</span>
                <h2 id="subprojects-title">Research projects</h2>
              </div>
              <div className={styles.subprojectList}>
                {subprojects.map((sub, index) => (
                  <article className={styles.subprojectCard} key={sub.id}>
                    <header className={styles.subprojectHeader}>
                      <span className={styles.subprojectIndex}>{String(index + 1).padStart(2, "0")}</span>
                      <div className={styles.subprojectTitleGroup}>
                        <h3>{sub.title}</h3>
                        {sub.status && <span className={styles.subprojectStatus}>{sub.status}</span>}
                      </div>
                    </header>
                    <p className={styles.subprojectSummary}>{sub.summary}</p>
                    <ul className={styles.subprojectHighlights}>
                      {sub.highlights.map((item, hIdx) => (
                        <li key={`${sub.id}-h-${hIdx}`}>{item}</li>
                      ))}
                    </ul>
                    {sub.skills && sub.skills.length > 0 && (
                      <ul className={styles.subprojectSkills}>
                        {sub.skills.map((skill) => <li key={skill}>{skill}</li>)}
                      </ul>
                    )}
                    {sub.media && sub.media.length > 0 && (
                      <div className={styles.subprojectMedia}>
                        <MediaGrid items={sub.media} fallbackAlt={sub.title} onSelectImage={setLightboxItem} />
                      </div>
                    )}
                    {sub.documents && sub.documents.length > 0 && (
                      <div className={styles.subprojectDocs}>
                        {sub.documents.map((doc) => (
                          <a
                            key={doc.url}
                            className={styles.subprojectDocLink}
                            href={encodeURI(doc.url)}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <AttachmentIcon type={doc.type} />
                            <span>{doc.label}</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <section className={styles.overview} aria-labelledby="overview-title">
              <div className={styles.sectionHeading}>
                <span>{nextSectionNum()}</span>
                <h2 id="overview-title">{kind === "project" ? "Project overview" : "Responsibilities & contributions"}</h2>
              </div>
              <div className={styles.detailList}>
                {entry.details.map((detail, index) => (
                  <div className={styles.detailRow} key={`${index}-${detail}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {entry.retrospective && (
            <section className={styles.retrospectiveSection} aria-labelledby="retrospective-title">
              <div className={styles.sectionHeading}>
                <span>{nextSectionNum()}</span>
                <h2 id="retrospective-title">{entry.retrospective.title}</h2>
              </div>
              <div className={styles.retrospectiveBox}>
                {entry.retrospective.intro && <p className={styles.retrospectiveIntro}>{entry.retrospective.intro}</p>}
                <ul className={styles.retrospectiveList}>
                  {entry.retrospective.points.map((point, idx) => (
                    <li key={`retro-${idx}`}>{point}</li>
                  ))}
                </ul>
                {entry.retrospective.takeaway && (
                  <p className={styles.retrospectiveTakeaway}>
                    <strong>Key takeaway:</strong> {entry.retrospective.takeaway}
                  </p>
                )}
              </div>
            </section>
          )}

          {gallery.length > 0 && (
            <section className={styles.gallerySection} aria-labelledby="gallery-title">
              <div className={styles.sectionHeading}>
                <span>{nextSectionNum()}</span>
                <h2 id="gallery-title">Gallery</h2>
              </div>
              <MediaGrid items={gallery} fallbackAlt={entry.title} onSelectImage={setLightboxItem} />
            </section>
          )}

          {entry.attachments.length > 0 && (
            <section className={styles.documentation} aria-labelledby="documentation-title">
              <div className={styles.sectionHeading}>
                <span>{nextSectionNum()}</span>
                <h2 id="documentation-title">Documents &amp; files</h2>
              </div>
              <div className={styles.attachmentTabs} role="group" aria-label="Choose a file">{entry.attachments.map((file, index) => <button type="button" key={`${file.url}-${index}`} className={selectedIndex === index ? styles.activeAttachment : undefined} aria-pressed={selectedIndex === index} onClick={() => setSelectedIndex(index)}><AttachmentIcon type={file.type} /><span>{file.label}</span></button>)}</div>
              {attachment ? <AttachmentPreview attachment={attachment} /> : null}
            </section>
          )}

          <Link className={styles.nextLink} href={`/#${sectionName}`}><span><small>CONTINUE EXPLORING</small>Back to {sectionName}<span className={styles.lime}>.</span></span><ArrowUpRight size={32} strokeWidth={1.3} aria-hidden="true" /></Link>
        </div>
      </div>

      {lightboxItem && lightboxItem.type === "image" && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={lightboxItem.caption ?? entry.title} onClick={() => setLightboxItem(null)}>
          <button type="button" className={styles.lightboxClose} onClick={() => setLightboxItem(null)} aria-label="Close image preview">
            <X size={22} aria-hidden="true" />
          </button>
          <div className={styles.lightboxInner} onClick={(event) => event.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={encodeURI(lightboxItem.src)} alt={lightboxItem.alt ?? lightboxItem.caption ?? entry.title} />
            {lightboxItem.caption && <p>{lightboxItem.caption}</p>}
          </div>
        </div>
      )}

      <footer className={styles.footer}><Link href="/">PRASHANT BHATTARAI</Link><span>MECHANICAL ENGINEERING</span><a href="#entry-title">BACK TO TOP ↑</a></footer>
    </main>
  );
}
