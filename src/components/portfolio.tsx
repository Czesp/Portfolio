"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Cog, Download, Github, Linkedin, Mail, Menu, Pause, Play, X } from "lucide-react";
import { certifications, experiences, leadership, profile, projects, skillGroups } from "@/data/portfolio";
import ProjectVisual, { getProjectCaption } from "@/components/project-visual";
import DepthSection, { DepthContext } from "@/components/depth-section";
import EngineeringOverlay from "@/components/engineering-overlay";

const CarScene = dynamic(() => import("@/components/car-scene"), { ssr: false });
const chapters = ["Home", "About", "Experience", "Projects", "Skills", "Contact"];
const chapterIds = ["home", "about", "experience", "projects", "skills", "contact"];
const annotations = [
  null,
  { part: "EDUCATION", title: "Mechanical engineering, MSU", detail: "CLASS OF 2028 · TAU BETA PI", metric: "4.00 GPA", href: "#about" },
  { part: "VEHICLE INTEGRATION", title: "EcoCAR · 2026 Blazer EV", detail: "FRONT HV JUNCTION BOX & SENSOR CART", metric: "2026 — PRESENT", href: "/experience/ecocar-vehicle-integration" },
  null,
  { part: "TECHNICAL STACK", title: "Autonomy, controls & CAD", detail: "ROS2 · C++ · SIEMENS NX · SOLIDWORKS", metric: "CSWP · SIX SIGMA GB", href: "#skills" },
  null,
];
const INITIAL_CERTS_VISIBLE = 6;

function SectionHeading({ index, label, children }: { index: string; label: string; children: React.ReactNode }) {
  return <div className="section-heading"><div className="eyebrow"><span className="section-number">{index}</span>{label}</div><h2>{children}</h2></div>;
}

function ProjectCardMedia({ project }: { project: (typeof projects)[number] }) {
  const [imgFailed, setImgFailed] = useState(false);
  if (project.heroImage && !imgFailed) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={encodeURI(project.heroImage.src)}
        alt={project.heroImage.alt}
        className="project-card-photo"
        onError={() => setImgFailed(true)}
      />
    );
  }
  return <ProjectVisual slug={project.slug} />;
}

export default function Portfolio() {
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);
  const activeId = useRef("home");
  const depthEnabled = mounted && !reducedMotion;
  const visibleCerts = showAllCerts ? certifications : certifications.slice(0, INITIAL_CERTS_VISIBLE);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = reducedMotion ? "auto" : "smooth";
    document.documentElement.style.scrollPaddingTop = depthEnabled ? "0px" : "95px";
    const frame = requestAnimationFrame(() => {
      const id = location.hash.slice(1) || activeId.current;
      const target = document.getElementById(id);
      if (target) window.scrollTo({ top: target.offsetTop, behavior: "instant" });
    });
    return () => { cancelAnimationFrame(frame); document.documentElement.style.scrollBehavior = ""; document.documentElement.style.scrollPaddingTop = ""; };
  }, [reducedMotion, depthEnabled]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0);
      const sections = chapterIds.map(id => document.getElementById(id));
      let current = 0;
      sections.forEach((section, i) => { if (section && section.getBoundingClientRect().top < innerHeight * .48) current = i; });
      activeId.current = chapterIds[current];
      setActive(current);
      frame = 0;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => { observer.disconnect(); removeEventListener("scroll", schedule); removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, []);

  // Light scroll-settle assist: only nudges after the user genuinely pauses (420ms)
  // right inside a dead transition seam, never fighting active scrolling or momentum.
  useEffect(() => {
    if (!depthEnabled) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let pointerActive = false;

    const cancel = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };

    const settle = () => {
      if (pointerActive) return;
      const tracks = chapterIds
        .map(id => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      if (!tracks.length) return;

      const y = scrollY;
      for (const track of tracks) {
        const panel = track.querySelector<HTMLElement>(".depth-panel");
        const panelHeight = panel?.offsetHeight ?? innerHeight;
        const readingDistance = Math.max(0, panelHeight - innerHeight);
        const start = track.offsetTop;
        const end = start + readingDistance;
        if (y >= start - 40 && y <= end + 40) return;
      }

      let bestTop = y;
      let bestDist = Infinity;
      for (const track of tracks) {
        const panel = track.querySelector<HTMLElement>(".depth-panel");
        const panelHeight = panel?.offsetHeight ?? innerHeight;
        const readingDistance = Math.max(0, panelHeight - innerHeight);
        const candidates = readingDistance > 0 ? [track.offsetTop, track.offsetTop + readingDistance] : [track.offsetTop];
        for (const candidate of candidates) {
          const dist = Math.abs(candidate - y);
          if (dist < bestDist) {
            bestDist = dist;
            bestTop = candidate;
          }
        }
      }

      if (bestDist > 40 && bestDist < innerHeight * 0.42) {
        window.scrollTo({ top: bestTop, behavior: "smooth" });
      }
    };

    const onScroll = () => {
      cancel();
      timer = setTimeout(settle, 420);
    };
    const onPointerDown = () => { pointerActive = true; cancel(); };
    const onPointerUp = () => { pointerActive = false; onScroll(); };
    const onUserInput = () => { cancel(); };

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("wheel", onUserInput, { passive: true });
    addEventListener("keydown", onUserInput);
    addEventListener("pointerdown", onPointerDown, { passive: true });
    addEventListener("pointerup", onPointerUp, { passive: true });
    addEventListener("touchstart", onPointerDown, { passive: true });
    addEventListener("touchend", onPointerUp, { passive: true });
    return () => {
      cancel();
      removeEventListener("scroll", onScroll);
      removeEventListener("wheel", onUserInput);
      removeEventListener("keydown", onUserInput);
      removeEventListener("pointerdown", onPointerDown);
      removeEventListener("pointerup", onPointerUp);
      removeEventListener("touchstart", onPointerDown);
      removeEventListener("touchend", onPointerUp);
    };
  }, [depthEnabled]);

  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setCopyFailed(false); setTimeout(() => setCopied(false), 2400); }
    catch { setCopyFailed(true); }
  }

  function scrollToTop() {
    history.replaceState(null, "", window.location.pathname);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  }

  const annotation = annotations[active];

  function navigateSection(event: MouseEvent<HTMLDivElement>) {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = link.getAttribute("href");
    const target = href && document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    history.replaceState(null, "", href);
    window.scrollTo({ top: target.offsetTop, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return <DepthContext value={depthEnabled}><div className="portfolio-root" data-reduced-motion={reducedMotion} data-depth-enabled={depthEnabled} onClickCapture={navigateSection}>
    <a className="skip-link" href="#about">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Prashant Bhattarai home">p<span>b</span><i>.</i></a>
      <a className="brand-name" href="#home">PRASHANT<br />BHATTARAI<span>MECHANICAL ENGINEERING</span></a>
      <nav id="main-navigation" className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
        {chapters.slice(1).map((chapter, index) => <a key={chapter} className={active === index + 1 ? "nav-active" : ""} href={`#${chapterIds[index + 1]}`} onClick={() => setMenuOpen(false)}>{chapter}<span /></a>)}
      </nav>
      <a href={profile.resume} className="resume-link" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15} /></a>
      <button className="menu-toggle" aria-controls="main-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
    </header>

    <div className={`car-stage stage-${chapterIds[active]}`} data-progress={progress.toFixed(3)}>
      <EngineeringOverlay chapter={active} progress={progress} reducedMotion={reducedMotion} />
      <div className="car-render" aria-hidden="true"><CarScene progress={progress} reducedMotion={reducedMotion} /></div>
      {annotation && (
        <Link className={`part-annotation annotation-${active}`} href={annotation.href}>
          <span>{annotation.part} <ArrowUpRight size={11} aria-hidden="true" /></span>
          <strong>{annotation.title}</strong>
          <small>{annotation.detail}</small>
          {annotation.metric && <em>{annotation.metric}</em>}
          <i aria-hidden="true" />
        </Link>
      )}
    </div>

    <aside className="chapter-rail" aria-label="Section navigation">{chapterIds.map((id, index) => <a key={id} href={`#${id}`} aria-label={chapters[index]} className={active === index ? "rail-active" : ""}><span>{String(index + 1).padStart(2, "0")}</span><i /></a>)}</aside>

    <main>
      <DepthSection id="home" className="hero section-shell">
        <div className="hero-drafting" aria-hidden="true"><span className="draft-corner draft-corner-tl" /><span className="draft-corner draft-corner-tr" /><span className="draft-corner draft-corner-bl" /><span className="draft-corner draft-corner-br" /><span className="draft-center-mark">+</span></div>
        <div className="hero-topline"><span className="eyebrow">PRASHANT BHATTARAI — MECHANICAL ENGINEERING</span><span className="edition">MISSISSIPPI STATE UNIVERSITY</span></div>
        <div className="hero-title"><h1>Designing<br />autonomous <span>systems.</span></h1><span className="hero-handnote">B.S. Mechanical Engineering · Class of 2028 · 4.00 GPA</span></div>
        <aside className="hero-design-note" aria-label="Engineering focus"><span className="note-index">FOCUS AREAS <span>01 /</span></span><strong>Hardware<br />to autonomy.</strong><div><span>CAD / HW</span><span>Siemens NX · SolidWorks</span></div><div><span>AUTONOMY</span><span>ROS2 · C++ · Isaac Sim</span></div><i aria-hidden="true" /></aside>
        <div className="hero-intro"><p>I’m Prashant Bhattarai—designing vehicle hardware, perception pipelines, and control systems from CAD and simulation to field-ready platforms.</p><a className="button button-lime" href="#projects"><span>Explore my work</span><ArrowUpRight size={20} /></a></div>
        <div className="hero-footer"><span className="hero-signature">Prashant Bhattarai</span><div className="hero-location">STARKVILLE, MISSISSIPPI</div><a className="quiet-about" href="#about">About me <ArrowDown size={15} /></a></div>
      </DepthSection>

      <DepthSection id="about" className="about-section content-section section-shell">
        <SectionHeading index="01" label="ABOUT">About<br />me<span>.</span></SectionHeading>
        <div className="about-layout"><figure className="profile-portrait">{profile.headshot ? <Image src={profile.headshot} alt="Prashant Bhattarai" width={560} height={700} unoptimized /> : <div className="portrait-placeholder" role="img" aria-label="Space for Prashant’s profile photo"><span>pb.</span><small>Portrait coming soon</small></div>}<figcaption>Prashant Bhattarai<span>MECHANICAL ENGINEERING</span></figcaption></figure><div className="about-writing"><div className="section-copy"><p className="large-copy">Mechanical design meets<br /><em>autonomous systems.</em></p><p>I’m a Mechanical Engineering student at Mississippi State University working across EV hardware integration, off-road autonomy, and robotics perception.</p><p>Right now, I serve as Undergraduate Lead for Vehicle Hardware Integration on MSU EcoCAR and conduct UAV-assisted autonomy and leader-follower research at CAVS.</p></div><div className="education-copy"><h3>Mississippi State University</h3><p>{profile.education.degree} · {profile.education.honors}</p><div><span>CLASS OF 2028</span><span>4.00 GPA</span></div></div></div></div>
        <div className="coursework"><span className="eyebrow">RELEVANT COURSEWORK</span><div className="coursework-tags">{profile.education.coursework.map(course => <span key={course}>{course}</span>)}</div></div>
      </DepthSection>

      <DepthSection id="experience" className="experience-section content-section section-shell">
        <SectionHeading index="02" label="EXPERIENCE">Experience &amp;<br />research<span>.</span></SectionHeading>
        <div className="experience-list">{experiences.map((experience, index) => <Link className="experience-row" href={`/experience/${experience.slug}`} key={experience.slug}><span className="row-number">0{index + 1}</span><div><span className="experience-period">{experience.period}</span><h3>{experience.title}</h3><p>{experience.organization.split(" · ")[0]}</p><span className="experience-category">{experience.category}</span></div><span className="row-arrow"><ArrowUpRight size={20} /></span></Link>)}</div>
        <div className="leadership-strip"><span className="eyebrow">LEADERSHIP &amp; ORGANIZATIONS</span>{leadership.map(item => <Link href={`/experience/${item.slug}`} key={item.slug}><span>{item.title}<small>{item.organization}</small></span><ArrowUpRight size={16} /></Link>)}</div>
      </DepthSection>

      <DepthSection id="projects" className="projects-section content-section section-shell">
        <div className="projects-heading"><SectionHeading index="03" label="SELECTED WORK">Featured<br />projects<span>.</span></SectionHeading><p>Control, simulation, and perception.<br />Built from first principles for hardware deployment.</p></div>
        <div className="project-grid">{projects.map((project, index) => <Link className="project-card" href={`/projects/${project.slug}`} key={project.slug}><div className="project-image"><div className="project-image-top"><span>PROJECT / 0{index + 1}</span><span className="project-plus">+</span></div><ProjectCardMedia project={project} /><span className="view-project">View project <ArrowUpRight size={17} /></span><span className="project-image-caption">{getProjectCaption(project.slug)}</span></div><div className="project-card-label"><span>{project.category}</span><ArrowUpRight size={19} /></div><h3>{project.title}</h3><p>{project.summary}</p><div className="project-tags">{project.skills.slice(0, 3).map(skill => <span key={skill}>{skill}</span>)}</div></Link>)}</div>
        <a className="text-link projects-github" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> More code on GitHub <ArrowUpRight size={16} /></a>
      </DepthSection>

      <DepthSection id="skills" className="skills-section content-section section-shell">
        <SectionHeading index="04" label="SKILLS">Technical<br />skills<span>.</span></SectionHeading>
        <div className="skills-list">{skillGroups.map((group, index) => <div className="skill-group" key={group.title}><div className="skill-group-title"><span>0{index + 1}</span><h3>{group.title}</h3><Cog size={18} /></div><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div>
        <div className="certifications-block" aria-labelledby="certifications-heading">
          <div className="certifications-header">
            <span className="eyebrow" id="certifications-heading">CERTIFICATIONS ({certifications.length})</span>
            {certifications.length > INITIAL_CERTS_VISIBLE && (
              <button type="button" className="cert-toggle" onClick={() => setShowAllCerts(v => !v)}>
                {showAllCerts ? "Show fewer" : `Show all (${certifications.length})`}
              </button>
            )}
          </div>
          <div className="cert-grid">
            {visibleCerts.map((cert) => cert.url ? (
              <a className="cert-tile cert-tile-link" key={cert.code} href={encodeURI(cert.url)} target="_blank" rel="noreferrer" aria-label={`View ${cert.code} — ${cert.title} certificate PDF`}>
                <div className="cert-tile-top">
                  <span className="cert-code">{cert.code}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </div>
                <strong>{cert.title}</strong>
                <small>{cert.issuer}</small>
              </a>
            ) : (
              <div className="cert-tile" key={cert.code}>
                <div className="cert-tile-top">
                  <span className="cert-code">{cert.code}</span>
                </div>
                <strong>{cert.title}</strong>
                <small>{cert.issuer}</small>
              </div>
            ))}
          </div>
        </div>
      </DepthSection>

      <DepthSection id="contact" className="contact-section content-section section-shell">
        <SectionHeading index="05" label="CONTACT">Let’s work<br />together<span>.</span></SectionHeading>
        <p className="section-lede">Open to autonomous vehicle, robotics, and mechanical engineering internships and research collaborations.</p>
        <a href={`mailto:${profile.email}`} className="button button-lime contact-cta">Email me <ArrowUpRight size={20} /></a>
        <div className="contact-links"><a href={`mailto:${profile.email}`}><Mail size={18} /><span>Email</span><ArrowUpRight size={17} /></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /><span>GitHub</span><ArrowUpRight size={17} /></a>{profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /><span>LinkedIn</span><ArrowUpRight size={17} /></a> : <span className="contact-unavailable"><Linkedin size={18} /><span>LinkedIn</span><small>COMING SOON</small></span>}</div>
        <button className="email-copy" onClick={copyEmail}>{profile.email}{copied ? <Check size={15} /> : <span>COPY ↗</span>}</button><span className="copy-status" role="status">{copied ? "Email copied." : copyFailed ? "Please select the email address to copy it." : ""}</span>
        <a href={profile.resume} download className="text-link download-resume"><Download size={16} /> Download resume <ArrowDown size={16} /></a>
        <div className="site-footer"><span>© {new Date().getFullYear()} PRASHANT BHATTARAI</span><button onClick={scrollToTop}>Back to top <ArrowUp size={15} /></button></div>
      </DepthSection>
    </main>

    <div className="journey-status"><div><span className="lime">0{active + 1}</span><span className="status-separator">/</span><span>{chapters[active].toUpperCase()}</span></div><div className="journey-track"><i style={{ transform: `scaleX(${progress})` }} /></div><button aria-label={reducedMotion ? "Enable animation" : "Reduce animation"} aria-pressed={reducedMotion} onClick={() => setReducedMotion(!reducedMotion)}>{reducedMotion ? <Play size={12} /> : <Pause size={12} />}<span>{reducedMotion ? "MOTION OFF" : "MOTION ON"}</span></button></div>
  </div></DepthContext>;
}
