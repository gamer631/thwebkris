"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const projects = [
  { number: "01", name: "NP.ai", category: "AI PLATFORM · OPEN SOURCE", description: "An extensible AI platform exploring multi-model intelligence, developer tooling and a foundation for useful AI products.", tags: ["Python", "AI", "LLM systems"], href: "https://github.com/gamer631/np-ai", mark: "NP" },
  { number: "02", name: "BeatStudio", category: "AUDIO ENGINEERING · ANDROID", description: "An Android-first digital audio workstation built around a Flutter interface and a native C++ audio foundation.", tags: ["Flutter", "C++", "Oboe"], href: "https://github.com/gamer631/beatsstudio", mark: "BS" },
  { number: "03", name: "Android AI", category: "MOBILE · ON-DEVICE AI", description: "An Android assistant project focused on practical voice interaction, offline commands and device-native experiences.", tags: ["Android", "Voice", "AI"], href: "https://github.com/gamer631/android-ai", mark: "AI" },
];
const focusAreas = ["AI & MACHINE LEARNING", "FULL-STACK DEVELOPMENT", "SYSTEMS & DEVELOPER TOOLS", "RESEARCH & EXPERIMENTATION"];

export function FigmaPortfolio() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const scope = root.current;
    if (!scope) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduceMotion) return;
      const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
      hero.from(".pr-kicker", { y: 18, autoAlpha: 0, duration: 0.55 })
        .from(".pr-title-line", { yPercent: 110, duration: 0.9, stagger: 0.12 }, "-=0.2")
        .from(".pr-intro, .pr-actions", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.12 }, "-=0.45")
        .from(".pr-orbit-art", { scale: 0.86, autoAlpha: 0, duration: 1.1 }, "-=0.9");
      gsap.to(".pr-orbit-one", { rotation: 360, duration: 46, repeat: -1, ease: "none" });
      gsap.to(".pr-orbit-two", { rotation: -360, duration: 64, repeat: -1, ease: "none" });
      gsap.to(".pr-core", { y: -12, duration: 3.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.utils.toArray<HTMLElement>(".pr-reveal").forEach((element) => {
        gsap.fromTo(element, { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: element, start: "top 86%", once: true } });
      });
      gsap.from(".pr-project", { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.14, ease: "power2.out", scrollTrigger: { trigger: ".pr-project-grid", start: "top 82%", once: true } });
    }, scope);
    const pauseWhenHidden = () => { if (document.hidden) gsap.globalTimeline.pause(); else gsap.globalTimeline.resume(); };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => { document.removeEventListener("visibilitychange", pauseWhenHidden); ctx.revert(); };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return (
    <main className="pr-site" ref={root}>
      <header className="pr-header">
        <a className="pr-brand" href="#top" onClick={closeMenu}>PUJAN RAUT <span>/ PORTFOLIO</span></a>
        <nav className={"pr-nav " + (menuOpen ? "is-open" : "")} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Work</a><a href="#about" onClick={closeMenu}>About</a><a href="#focus" onClick={closeMenu}>Expertise</a><a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="pr-availability" href="mailto:hello@pujanraut.com">AVAILABLE FOR SELECT WORK <ArrowUpRight size={14} /></a>
        <button className="pr-menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </header>
      <section className="pr-hero pr-shell" id="top" aria-labelledby="pr-hero-title">
        <div className="pr-kicker"><span className="pr-live-dot" /> INDEPENDENT DEVELOPER · NEPAL</div>
        <div className="pr-hero-layout">
          <div className="pr-hero-copy">
            <h1 id="pr-hero-title"><span className="pr-title-mask"><span className="pr-title-line">Building</span></span><span className="pr-title-mask"><span className="pr-title-line pr-title-accent">what comes</span></span><span className="pr-title-mask"><span className="pr-title-line">next<span className="pr-period">.</span></span></span></h1>
            <p className="pr-intro">I’m Pujan — a developer exploring AI, intelligent systems, and thoughtful digital experiences. Turning ambitious ideas into useful technology.</p>
            <div className="pr-actions"><a className="pr-button pr-button-primary" href="#work">Explore selected work <ArrowDownRight size={17} /></a><a className="pr-button pr-button-quiet" href="#contact">Get in touch <ArrowUpRight size={16} /></a></div>
          </div>
          <div className="pr-orbit-art" aria-hidden="true"><div className="pr-orbit pr-orbit-one" /><div className="pr-orbit pr-orbit-two" /><div className="pr-orbit pr-orbit-three" /><div className="pr-core"><span>PR</span></div><span className="pr-art-caption">27°42′N / 85°19′E<br />NEPAL · 2026</span></div>
        </div>
        <div className="pr-hero-bottom"><span>SCROLL TO EXPLORE <ArrowDownRight size={14} /></span><span>SOFTWARE · AI · RESEARCH · EXPERIMENTATION</span></div>
      </section>
      <section className="pr-section pr-shell" id="work">
        <div className="pr-section-heading pr-reveal"><span className="pr-section-index">01 / SELECTED WORK</span><div><h2>Ideas into <em>impact.</em></h2><p>A few things I’m building, exploring and learning from.</p></div></div>
        <div className="pr-project-grid">{projects.map((project) => <article className="pr-project" key={project.number}><a className="pr-project-art" href={project.href} target="_blank" rel="noreferrer" aria-label={"Explore " + project.name + " on GitHub"}><span className="pr-project-index">{project.number} / OPEN SOURCE</span><span className="pr-project-monogram">{project.mark}</span><span className="pr-project-open"><ArrowUpRight size={19} /></span></a><div className="pr-project-meta"><span>{project.category}</span><span>{project.number}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="pr-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
      </section>
      <section className="pr-section pr-shell pr-about" id="about">
        <div className="pr-section-heading pr-reveal"><span className="pr-section-index">02 / ABOUT</span><div><h2>Curiosity first.<br /><em>Engineering always.</em></h2></div></div>
        <div className="pr-about-copy pr-reveal"><p>I care about technology that solves real problems. My interests span software engineering, AI and machine learning, developer tools, and research-driven product building.</p><p>I learn by making things: testing ideas, studying how systems work, and turning experiments into useful software. I’m especially interested in the possibilities that open up when thoughtful engineering meets ambitious research.</p></div>
      </section>
      <section className="pr-section pr-shell pr-focus" id="focus">
        <div className="pr-section-heading pr-reveal"><span className="pr-section-index">03 / AREAS OF FOCUS</span><div><h2>Where I put<br /><em>my curiosity.</em></h2></div></div>
        <div className="pr-focus-list pr-reveal">{focusAreas.map((area, index) => <div className="pr-focus-row" key={area}><span>0{index + 1}</span><h3>{area}</h3><ArrowUpRight size={18} /></div>)}</div>
      </section>
      <section className="pr-contact pr-shell" id="contact"><span className="pr-section-index">04 / HAVE A GOOD IDEA?</span><h2>Let’s make<br /><em>it real.</em></h2><div className="pr-contact-bottom"><p>Open to thoughtful collaborations, ambitious projects, and conversations about technology.</p><a className="pr-button pr-button-primary" href="mailto:hello@pujanraut.com">Start a conversation <ArrowRight size={17} /></a></div></section>
      <footer className="pr-footer pr-shell"><span>© 2026 PUJAN RAUT</span><span>DESIGNED WITH INTENT · BUILT FOR THE FUTURE</span><a href="https://github.com/gamer631" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13} /></a></footer>
    </main>
  );
}
