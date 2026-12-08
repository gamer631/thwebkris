"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, Menu, MoveUpRight, Sparkles, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Page = "home" | "about" | "expertise" | "contact";
const nav = [
  { label: "Home", href: "/", page: "home" },
  { label: "About", href: "/about", page: "about" },
  { label: "Expertise", href: "/expertise", page: "expertise" },
  { label: "Contact", href: "/contact", page: "contact" },
] as const;

const disciplines = [
  { number: "01", title: "Artificial intelligence", detail: "Exploring machine learning, intelligent systems and practical AI experiences.", words: ["Machine learning", "LLM systems", "Applied AI"] },
  { number: "02", title: "Digital experiences", detail: "Building thoughtful interfaces that balance clarity, performance and character.", words: ["Frontend engineering", "Interaction design", "Web experiences"] },
  { number: "03", title: "Systems engineering", detail: "Understanding the foundations beneath software: architecture, tooling and reliable systems.", words: ["Software architecture", "Developer tooling", "Automation"] },
  { number: "04", title: "Research & experimentation", detail: "Learning through prototypes, technical exploration and turning questions into working ideas.", words: ["Technical research", "Prototyping", "Problem solving"] },
];

function Wordmark() {
  return <Link className="lux-wordmark" href="/" aria-label="Pujan Raut home"><span className="lux-monogram">P<span>R</span></span><span className="lux-wordmark-name">PUJAN RAUT<small>INDEPENDENT DEVELOPER</small></span></Link>;
}

function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="lux-header">
      <Wordmark />
      <nav className={"lux-nav" + (open ? " is-open" : "")} aria-label="Primary navigation">
        {nav.map((item) => <a key={item.page} href={item.href} onClick={() => setOpen(false)} className={page === item.page ? "is-active" : ""} aria-current={page === item.page ? "page" : undefined}>{item.label}<span /></a>)}
      </nav>
      <a className="lux-header-cta" href="/contact">LET’S TALK <MoveUpRight size={14} /></a>
      <button className="lux-menu" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </header>
  );
}

function Footer() {
  return <footer className="lux-footer"><Link href="/" className="lux-footer-mark">PR<span>.</span></Link><span>INDEPENDENTLY CURIOUS. INTENTIONALLY BUILT.</span><a href="#top" className="lux-back-top">BACK TO TOP <ArrowUpRight size={13} /></a></footer>;
}

function OrbitalArtwork() {
  return <div className="lux-art" aria-hidden="true"><div className="lux-art-glow" /><div className="lux-ring lux-ring-a"><i /></div><div className="lux-ring lux-ring-b"><i /></div><div className="lux-ring lux-ring-c"><i /></div><div className="lux-art-core"><span>PR</span></div><span className="lux-coordinate lux-coordinate-a">27°42′N<br />85°19′E</span><span className="lux-coordinate lux-coordinate-b">FIG. 001 — FORM / MOTION</span><span className="lux-cross lux-cross-a">+</span><span className="lux-cross lux-cross-b">+</span></div>;
}

function HomePage() {
  return <>
    <section className="lux-home-hero lux-wrap" id="top">
      <div className="lux-eyebrow lux-hero-eyebrow"><span className="lux-status-dot" /> PORTFOLIO / 2026 <span className="lux-eyebrow-line" /> NEPAL</div>
      <div className="lux-home-grid">
        <div className="lux-home-copy">
          <p className="lux-overline">THE DIGITAL CRAFT OF</p>
          <h1><span className="lux-line-mask"><span className="lux-title-line">Pujan</span></span><span className="lux-line-mask"><span className="lux-title-line lux-title-italic">Raut<span className="lux-gold-dot">.</span></span></span></h1>
          <p className="lux-home-description">Developer, technology enthusiast and curious mind. I explore the space between intelligent technology and meaningful digital experiences.</p>
          <div className="lux-hero-actions"><a href="/about" className="lux-button lux-button-gold">DISCOVER MY STORY <ArrowUpRight size={16} /></a><a href="/expertise" className="lux-text-link">EXPLORE EXPERTISE <ArrowRight size={15} /></a></div>
        </div>
        <OrbitalArtwork />
      </div>
      <div className="lux-hero-foot"><span>SCROLL TO DISCOVER <ArrowDown size={13} /></span><span>DESIGNING TOMORROW, ONE IDEA AT A TIME</span><span>01 — 04</span></div>
    </section>
    <section className="lux-intro-band lux-wrap lux-reveal"><span className="lux-section-tag">A LITTLE ABOUT MY APPROACH</span><p>Good technology should feel <em>effortless.</em> Great technology should make you wonder how you ever worked without it.</p><a href="/about" className="lux-circle-link" aria-label="Read about Pujan"><ArrowUpRight /></a></section>
    <section className="lux-home-focus lux-wrap lux-reveal"><div className="lux-section-top"><span className="lux-section-tag">WHAT DRIVES ME / 01</span><span className="lux-muted-label">CURIOSITY WITHOUT A FINISH LINE</span></div><div className="lux-focus-teaser"><h2>Technology is<br /><em>my medium.</em></h2><div><p>From intelligent systems to expressive interfaces, I’m interested in the details that turn ambitious concepts into useful realities.</p><a href="/expertise" className="lux-underlined-link">EXPLORE MY EXPERTISE <ArrowUpRight size={14} /></a></div></div></section>
    <section className="lux-home-cta lux-wrap lux-reveal"><span className="lux-section-tag">HAVE SOMETHING IN MIND?</span><h2>Let’s create<br /><em>what’s next.</em></h2><a href="/contact" className="lux-button lux-button-outline">START A CONVERSATION <ArrowUpRight size={16} /></a><div className="lux-cta-orbit" aria-hidden="true" /></section>
  </>;
}

function AboutPage() {
  return <section className="lux-inner-page lux-wrap" id="top">
    <div className="lux-page-topline"><span className="lux-section-tag">02 / THE PERSON BEHIND THE PIXELS</span><span className="lux-muted-label">ABOUT</span></div>
    <div className="lux-page-heading lux-reveal"><p className="lux-overline">A MIND IN CONSTANT MOTION</p><h1>Curious by<br /><em>nature.</em></h1><p className="lux-page-lead">I’m Pujan Raut — an independent developer from Nepal, drawn to the intersection of technology, creativity and problem solving.</p></div>
    <div className="lux-about-layout">
      <div className="lux-about-visual lux-reveal"><OrbitalArtwork /><span className="lux-visual-caption">A STUDY IN CURIOSITY / NO. 002</span></div>
      <div className="lux-about-story lux-reveal"><span className="lux-section-tag">THE WAY I SEE IT</span><h2>Learn deeply.<br /><em>Build boldly.</em></h2><p>I believe the best way to understand technology is to get hands-on with it. I enjoy exploring how things work, experimenting with ideas and gradually turning what I learn into something real.</p><p>My interests move across software engineering, artificial intelligence, systems and digital product experiences. I’m motivated by meaningful challenges, thoughtful craft and the possibility of building things that are genuinely useful.</p><p>There is always more to learn. That is the exciting part.</p><div className="lux-signature">Pujan Raut<span>ALWAYS EXPLORING <Asterisk size={13} /></span></div></div>
    </div>
    <div className="lux-values lux-reveal"><div className="lux-section-top"><span className="lux-section-tag">PERSONAL PRINCIPLES</span><span className="lux-muted-label">THE FOUNDATION</span></div><div className="lux-values-grid"><article><span>01</span><h3>Stay curious.</h3><p>Ask better questions. Keep learning. Never stop exploring.</p></article><article><span>02</span><h3>Make it useful.</h3><p>Let real problems guide the work, not technology for its own sake.</p></article><article><span>03</span><h3>Care about craft.</h3><p>Thoughtful details, clear thinking and quality in every layer.</p></article></div></div>
    <div className="lux-page-next"><span>CONTINUE EXPLORING</span><a href="/expertise">Areas of expertise <ArrowUpRight /></a></div>
  </section>;
}

function ExpertisePage() {
  return <section className="lux-inner-page lux-wrap" id="top">
    <div className="lux-page-topline"><span className="lux-section-tag">03 / WHAT I EXPLORE</span><span className="lux-muted-label">EXPERTISE</span></div>
    <div className="lux-page-heading lux-reveal"><p className="lux-overline">A MULTIDISCIPLINARY MINDSET</p><h1>Many fields.<br /><em>One curiosity.</em></h1><p className="lux-page-lead">A growing set of interests shaped by experimentation, independent learning and a desire to understand the technology shaping our world.</p></div>
    <div className="lux-disciplines">{disciplines.map((item) => <article className="lux-discipline lux-reveal" key={item.number}><span className="lux-discipline-number">{item.number}</span><div className="lux-discipline-main"><h2>{item.title}</h2><p>{item.detail}</p><div className="lux-discipline-tags">{item.words.map((word) => <span key={word}>{word}</span>)}</div></div><ArrowUpRight className="lux-discipline-arrow" size={21} /></article>)}</div>
    <div className="lux-expertise-note lux-reveal"><Sparkles size={19} /><p>These are active areas of exploration — a snapshot of what I’m learning, practising and aiming to deepen over time.</p></div>
    <div className="lux-page-next"><span>HAVE A CHALLENGE IN MIND?</span><a href="/contact">Let’s talk about it <ArrowUpRight /></a></div>
  </section>;
}

function ContactPage() {
  return <section className="lux-inner-page lux-wrap lux-contact-page" id="top">
    <div className="lux-page-topline"><span className="lux-section-tag">04 / OPEN THE CONVERSATION</span><span className="lux-muted-label">CONTACT</span></div>
    <div className="lux-contact-layout">
      <div className="lux-contact-copy lux-reveal"><p className="lux-overline">GOOD THINGS START WITH A HELLO</p><h1>Have an idea?<br /><em>Let’s talk.</em></h1><p className="lux-page-lead">I’m always interested in thoughtful conversations, creative collaborations and ambitious ideas around technology.</p><div className="lux-contact-note"><span className="lux-status-dot" /> OPEN TO MEANINGFUL CONNECTIONS</div></div>
      <div className="lux-contact-card lux-reveal"><span className="lux-section-tag">A NOTE TO BEGIN</span><div className="lux-contact-symbol"><span>PR</span><i /></div><h2>Every great project<br />starts somewhere.</h2><p>Whether you have a question, an opportunity or simply want to exchange ideas, I’d be glad to hear from you.</p><div className="lux-contact-detail"><span>CONTACT DETAILS</span><strong>Coming soon</strong><small>Direct contact links will be added here.</small></div></div>
    </div>
    <div className="lux-contact-bottom lux-reveal"><span>THANK YOU FOR STOPPING BY</span><Link href="/" className="lux-underlined-link"><ArrowLeft size={14} /> BACK TO HOME</Link></div>
  </section>;
}

export function FigmaPortfolio({ page }: { page: Page }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const scope = root.current;
    if (!scope) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (reduced) return;
      gsap.fromTo(".lux-header", { y: -22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .75, ease: "power3.out" });
      gsap.fromTo(".lux-hero-eyebrow,.lux-page-topline", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7, delay: .12, ease: "power2.out" });
      gsap.fromTo(".lux-title-line,.lux-page-heading h1,.lux-contact-copy h1", { yPercent: 115, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1.05, stagger: .12, delay: .18, ease: "power4.out" });
      gsap.fromTo(".lux-home-description,.lux-hero-actions,.lux-page-lead", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, delay: .5, stagger: .12, ease: "power3.out" });
      gsap.fromTo(".lux-art", { scale: .84, rotate: -8, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1.3, delay: .25, ease: "power3.out" });
      gsap.to(".lux-ring-a", { rotate: 360, duration: 48, repeat: -1, ease: "none" });
      gsap.to(".lux-ring-b", { rotate: -360, duration: 62, repeat: -1, ease: "none" });
      gsap.to(".lux-ring-c", { rotate: 360, duration: 85, repeat: -1, ease: "none" });
      gsap.to(".lux-art-core", { y: -9, duration: 3.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.utils.toArray<HTMLElement>(".lux-reveal").forEach((element) => {
        gsap.fromTo(element, { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>(".lux-discipline").forEach((element, index) => {
        gsap.fromTo(element, { x: -22, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .75, delay: index * .06, ease: "power2.out", scrollTrigger: { trigger: element, start: "top 90%", once: true } });
      });
      gsap.to(".lux-cta-orbit", { rotate: 360, duration: 90, repeat: -1, ease: "none" });
    }, scope);
    return () => context.revert();
  }, [page]);
  return <main className={"lux-site lux-page-" + page} ref={root}><div className="lux-grain" aria-hidden="true" /><div className="lux-top-glow" aria-hidden="true" /><Header page={page} />{page === "home" ? <HomePage /> : page === "about" ? <AboutPage /> : page === "expertise" ? <ExpertisePage /> : <ContactPage />}<Footer /></main>;
}
