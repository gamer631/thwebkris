"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, Menu, Sparkles, X } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Page = "home" | "about" | "expertise" | "contact";

const navigation: { label: string; href: string; page: Page }[] = [
  { label: "Home", href: "/", page: "home" },
  { label: "About", href: "/about", page: "about" },
  { label: "Expertise", href: "/expertise", page: "expertise" },
  { label: "Contact", href: "/contact", page: "contact" },
];

const disciplines = [
  { number: "01", title: "AI & machine learning", detail: "Exploring model behaviour, applied intelligence, and AI experiences that solve real problems.", tags: ["Machine learning", "LLM systems", "Applied AI"] },
  { number: "02", title: "Product engineering", detail: "Designing and building thoughtful digital experiences with clarity, performance, and character.", tags: ["Frontend engineering", "Interaction design", "Web experiences"] },
  { number: "03", title: "Systems & developer tools", detail: "Understanding the foundations beneath software: architecture, workflows, automation, and reliable systems.", tags: ["Software architecture", "Developer tooling", "Automation"] },
  { number: "04", title: "Research & experimentation", detail: "Learning through prototypes, technical exploration, and evidence-led iteration.", tags: ["Technical research", "Prototyping", "Problem solving"] },
];

function TransitionLink({ href, className, children, label, onNavigate }: {
  href: string;
  className?: string;
  children: React.ReactNode;
  label?: string;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate?.();
    if (window.location.pathname === href) return;
    const curtain = document.querySelector(".pr-route-curtain");
    if (!curtain) {
      router.push(href);
      return;
    }
    gsap.to(curtain, {
      scaleY: 1,
      transformOrigin: "bottom",
      duration: 0.42,
      ease: "power4.inOut",
      onComplete: () => router.push(href),
    });
  };
  return <Link href={href} className={className} aria-label={label} onClick={handleClick}>{children}</Link>;
}

function Wordmark() {
  return (
    <TransitionLink href="/" className="pr-wordmark" label="Pujan Raut home">
      <span className="pr-monogram">P<span>R</span></span>
      <span className="pr-wordmark-copy">PUJAN RAUT<small>INDEPENDENT DIGITAL PRACTICE</small></span>
    </TransitionLink>
  );
}

function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="pr-header">
      <Wordmark />
      <nav className={"pr-nav" + (open ? " is-open" : "")} aria-label="Primary navigation">
        {navigation.map((item) => (
          <TransitionLink key={item.page} href={item.href} onNavigate={() => setOpen(false)} className={page === item.page ? "is-active" : ""}>
            <span className="pr-nav-index">0{navigation.indexOf(item) + 1}</span>{item.label}
          </TransitionLink>
        ))}
      </nav>
      <TransitionLink href="/contact" className="pr-header-cta">LET’S TALK <ArrowUpRight size={14} /></TransitionLink>
      <button className="pr-menu" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
        {open ? <X size={19} /> : <Menu size={19} />}
      </button>
    </header>
  );
}

function Footer() {
  return (
    <footer className="pr-footer">
      <TransitionLink href="/" className="pr-footer-mark">PR<span>.</span></TransitionLink>
      <span>BUILT WITH CURIOSITY / NEPAL</span>
      <button className="pr-back-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>BACK TO TOP <ArrowUpRight size={13} /></button>
    </footer>
  );
}

function SignalGeometry() {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
  });

  return (
    <group ref={group}>
      <mesh rotation={[0.55, 0.15, 0]}>
        <torusKnotGeometry args={[0.78, 0.018, 180, 12, 2, 5]} />
        <meshStandardMaterial color="#c8ff5a" emissive="#83b52d" emissiveIntensity={1.15} metalness={0.78} roughness={0.24} />
      </mesh>
      <mesh rotation={[Math.PI / 2.7, 0.2, 0]}>
        <torusGeometry args={[1.12, 0.006, 8, 160]} />
        <meshBasicMaterial color="#e2ffad" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[0.2, 0.7, Math.PI / 3]}>
        <torusGeometry args={[1.28, 0.004, 8, 160]} />
        <meshBasicMaterial color="#c8ff5a" transparent opacity={0.28} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.16, 2]} />
        <meshStandardMaterial color="#e2ffad" emissive="#c8ff5a" emissiveIntensity={0.8} metalness={0.65} roughness={0.2} />
      </mesh>
    </group>
  );
}

function SignalScene() {
  return (
    <div className="pr-3d-scene">
      <Canvas
        camera={{ position: [0, 0, 4.4], fov: 38 }}
        dpr={[1, 1.35]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<span className="pr-scene-fallback" />}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 2, 4]} intensity={24} color="#d8ff9a" />
        <pointLight position={[-3, -2, -2]} intensity={12} color="#82a943" />
        <SignalGeometry />
      </Canvas>
    </div>
  );
}

function OrbitalArtwork() {
  return (
    <div className="pr-art" aria-hidden="true">
      <div className="pr-art-glow" />
      <SignalScene />
      <div className="pr-orbit pr-orbit-a"><i /></div>
      <div className="pr-orbit pr-orbit-b"><i /></div>
      <div className="pr-orbit pr-orbit-c"><i /></div>
      <div className="pr-art-core"><span>PR</span></div>
      <span className="pr-coordinate pr-coordinate-a">27°42′N<br />85°19′E</span>
      <span className="pr-coordinate pr-coordinate-b">FIELD NOTE / 001</span>
      <span className="pr-cross pr-cross-a">+</span>
      <span className="pr-cross pr-cross-b">+</span>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="pr-eyebrow"><span className="pr-status-dot" />{children}</p>;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <span className="pr-section-label">{children}</span>;
}

function ActionLink({ href, children, primary = false }: { href: string; children: React.ReactNode; primary?: boolean }) {
  return <TransitionLink href={href} className={primary ? "pr-button pr-button-primary pr-magnetic" : "pr-button pr-button-secondary"}>{children}</TransitionLink>;
}

function HomePage() {
  return (
    <>
      <section className="pr-home-hero pr-wrap" id="top">
        <Eyebrow>INDEPENDENT DEVELOPER / NEPAL / 2026</Eyebrow>
        <div className="pr-home-grid">
          <div className="pr-home-copy">
            <p className="pr-overline">THE DIGITAL CRAFT OF</p>
            <h1><span className="pr-title-mask"><span className="pr-title-line">I build the</span></span><span className="pr-title-mask"><span className="pr-title-line pr-title-accent">next signal.</span></span></h1>
            <p className="pr-home-description">I’m Pujan Raut — exploring AI, intelligent systems, and thoughtful digital experiences. I turn ambitious ideas into useful technology.</p>
            <div className="pr-hero-actions">
              <ActionLink href="/expertise" primary>EXPLORE MY APPROACH <ArrowUpRight size={15} /></ActionLink>
              <ActionLink href="/about">DISCOVER MY STORY <ArrowRight size={15} /></ActionLink>
            </div>
          </div>
          <OrbitalArtwork />
        </div>
        <div className="pr-hero-foot"><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span><span>USEFUL TECHNOLOGY. THOUGHTFULLY MADE.</span><span>01 — 04</span></div>
      </section>

      <section className="pr-marquee-wrap" aria-label="Areas of interest">
        <div className="pr-marquee-track">
          {Array.from({ length: 2 }, (_, index) => (
            <div className="pr-marquee-group" key={index}>
              <span>AI & MACHINE LEARNING</span><i>✳</i><span>PRODUCT ENGINEERING</span><i>✳</i><span>SYSTEMS & TOOLS</span><i>✳</i><span>RESEARCH & EXPERIMENTATION</span><i>✳</i>
            </div>
          ))}
        </div>
      </section>

      <section className="pr-intro-band pr-wrap pr-reveal">
        <SectionLabel>A PRACTICE BUILT AROUND CURIOSITY</SectionLabel>
        <p>Good technology should feel <em>effortless.</em> Great technology should make you wonder how you ever worked without it.</p>
        <TransitionLink href="/about" className="pr-circle-link" label="Read about Pujan"><ArrowUpRight /></TransitionLink>
      </section>

      <section className="pr-manifesto pr-wrap pr-reveal">
        <div className="pr-section-top"><SectionLabel>01 / THE POINT OF VIEW</SectionLabel><span className="pr-muted-label">CURIOSITY WITHOUT A FINISH LINE</span></div>
        <div className="pr-manifesto-heading"><h2>Useful technology.<br /><em>Thoughtfully made.</em></h2><p>From intelligent systems to expressive interfaces, I’m interested in the details that turn ambitious concepts into useful realities.</p></div>
        <div className="pr-principles">
          <article><span>01 / BUILD WITH INTENT</span><h3>Make it useful.</h3><p>Start with the problem, then engineer a clear and durable solution.</p></article>
          <article><span>02 / STAY EXPERIMENTAL</span><h3>Learn by making.</h3><p>Prototype, test assumptions, and keep the feedback loop honest.</p></article>
          <article><span>03 / THINK LONG-TERM</span><h3>Build beyond today.</h3><p>Care about craft, accessibility, and the people technology serves.</p></article>
        </div>
      </section>

      <section className="pr-home-cta pr-wrap pr-reveal">
        <SectionLabel>HAVE SOMETHING IN MIND?</SectionLabel>
        <h2>Have a good problem?<br /><em>Let’s make it matter.</em></h2>
        <ActionLink href="/contact" primary>START A CONVERSATION <ArrowUpRight size={15} /></ActionLink>
        <div className="pr-cta-orbit" aria-hidden="true" />
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <section className="pr-inner-page pr-wrap" id="top">
      <div className="pr-page-topline"><SectionLabel>02 / THE PERSON BEHIND THE PRACTICE</SectionLabel><span className="pr-muted-label">ABOUT</span></div>
      <div className="pr-page-heading pr-reveal">
        <p className="pr-overline">A MIND IN CONSTANT MOTION</p>
        <h1>Curiosity is my<br /><em>operating system.</em></h1>
        <p className="pr-page-lead">I’m Pujan Raut, an independent developer from Nepal. I’m interested in the space where engineering, artificial intelligence, and human needs meet — and in building technology that earns its place in the real world.</p>
      </div>
      <div className="pr-about-layout">
        <div className="pr-about-visual pr-reveal"><OrbitalArtwork /><span className="pr-visual-caption">A STUDY IN CURIOSITY / NO. 002</span></div>
        <div className="pr-about-story pr-reveal">
          <SectionLabel>THE WAY I SEE IT</SectionLabel>
          <h2>Learn deeply.<br /><em>Build boldly.</em></h2>
          <p>I believe the best way to understand technology is to get hands-on with it. I enjoy exploring how things work, experimenting with ideas, and gradually turning what I learn into something real.</p>
          <p>My interests move across software engineering, artificial intelligence, systems, and digital product experiences. I’m motivated by meaningful challenges, thoughtful craft, and the possibility of building things that are genuinely useful.</p>
          <p>There is always more to learn. That is the exciting part.</p>
          <div className="pr-signature">Pujan Raut<span>ALWAYS EXPLORING <Asterisk size={13} /></span></div>
        </div>
      </div>
      <div className="pr-values pr-reveal">
        <div className="pr-section-top"><SectionLabel>PERSONAL PRINCIPLES</SectionLabel><span className="pr-muted-label">THE FOUNDATION</span></div>
        <div className="pr-values-grid">
          <article><span>01</span><h3>Stay curious.</h3><p>Ask better questions. Keep learning. Never stop exploring.</p></article>
          <article><span>02</span><h3>Make it useful.</h3><p>Let real problems guide the work, not technology for its own sake.</p></article>
          <article><span>03</span><h3>Care about craft.</h3><p>Thoughtful details, clear thinking, and quality in every layer.</p></article>
        </div>
      </div>
      <div className="pr-page-next"><span>CONTINUE EXPLORING</span><TransitionLink href="/expertise">Areas of expertise <ArrowUpRight /></TransitionLink></div>
    </section>
  );
}

function ExpertisePage() {
  return (
    <section className="pr-inner-page pr-wrap" id="top">
      <div className="pr-page-topline"><SectionLabel>03 / WHAT I EXPLORE</SectionLabel><span className="pr-muted-label">EXPERTISE</span></div>
      <div className="pr-page-heading pr-reveal">
        <p className="pr-overline">A MULTIDISCIPLINARY MINDSET</p>
        <h1>Many fields.<br /><em>One curiosity.</em></h1>
        <p className="pr-page-lead">A growing set of interests shaped by experimentation, independent learning, and a desire to understand the technology shaping our world.</p>
      </div>
      <div className="pr-disciplines">
        {disciplines.map((item) => (
          <article className="pr-discipline pr-reveal" key={item.number}>
            <span className="pr-discipline-number">{item.number}</span>
            <div className="pr-discipline-main"><h2>{item.title}</h2><p>{item.detail}</p><div className="pr-discipline-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
            <ArrowUpRight className="pr-discipline-arrow" size={21} />
          </article>
        ))}
      </div>
      <div className="pr-expertise-note pr-reveal"><Sparkles size={18} /><p>These are active areas of exploration — a snapshot of what I’m learning, practising, and aiming to deepen over time.</p></div>
      <div className="pr-process pr-reveal">
        <div className="pr-section-top"><SectionLabel>HOW I APPROACH A CHALLENGE</SectionLabel><span className="pr-muted-label">A SIMPLE LOOP</span></div>
        <div className="pr-process-grid">
          <article><span>01</span><h3>Discover</h3><p>Understand the real need.</p></article>
          <article><span>02</span><h3>Prototype</h3><p>Make the idea tangible.</p></article>
          <article><span>03</span><h3>Engineer</h3><p>Build with care.</p></article>
          <article><span>04</span><h3>Iterate</h3><p>Measure and improve.</p></article>
        </div>
      </div>
      <div className="pr-page-next"><span>HAVE A CHALLENGE IN MIND?</span><TransitionLink href="/contact">Let’s talk about it <ArrowUpRight /></TransitionLink></div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="pr-inner-page pr-contact-page pr-wrap" id="top">
      <div className="pr-page-topline"><SectionLabel>04 / OPEN THE CONVERSATION</SectionLabel><span className="pr-muted-label">CONTACT</span></div>
      <div className="pr-contact-layout">
        <div className="pr-contact-copy pr-reveal">
          <p className="pr-overline">GOOD THINGS START WITH A HELLO</p>
          <h1>Have an idea?<br /><em>Let’s talk.</em></h1>
          <p className="pr-page-lead">I’m interested in thoughtful conversations, creative collaborations, and ambitious ideas around technology.</p>
          <div className="pr-contact-note"><span className="pr-status-dot" /> OPEN TO MEANINGFUL CONNECTIONS</div>
        </div>
        <div className="pr-contact-card pr-reveal">
          <SectionLabel>A NOTE TO BEGIN</SectionLabel>
          <div className="pr-contact-symbol"><span>PR</span><i /></div>
          <h2>Every great project<br />starts somewhere.</h2>
          <p>Whether you have a question, an opportunity, or simply want to exchange ideas, I’d be glad to hear from you.</p>
          <div className="pr-contact-detail"><span>CONTACT DETAILS</span><strong>Coming soon</strong><small>Direct contact links will be added here.</small></div>
        </div>
      </div>
      <div className="pr-contact-bottom pr-reveal"><span>THANK YOU FOR STOPPING BY</span><TransitionLink href="/" className="pr-underlined-link"><ArrowLeft size={14} /> BACK TO HOME</TransitionLink></div>
    </section>
  );
}

export function FigmaPortfolio({ page }: { page: Page }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const scope = root.current;
    if (!scope) return;

    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add({
        reduce: "(prefers-reduced-motion: reduce)",
        desktop: "(min-width: 768px)",
      }, (self) => {
        const { reduce, desktop } = self.conditions as { reduce: boolean; desktop: boolean };
        if (reduce) {
          gsap.set(".pr-route-curtain", { scaleY: 0 });
          return;
        }

        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro.fromTo(".pr-route-curtain", { scaleY: 1, transformOrigin: "top" }, { scaleY: 0, duration: 0.72, ease: "power4.inOut" })
          .fromTo(".pr-header", { y: -20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, "-=0.25")
          .fromTo(".pr-eyebrow,.pr-page-topline", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 }, "-=0.35")
          .fromTo(".pr-title-line,.pr-page-heading h1,.pr-contact-copy h1", { yPercent: 115, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1, stagger: 0.12, ease: "power4.out" }, "-=0.25")
          .fromTo(".pr-home-description,.pr-hero-actions,.pr-page-lead", { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.72, stagger: 0.1 }, "-=0.45")
          .fromTo(".pr-art", { scale: 0.84, rotate: -8, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1.2, ease: "power3.out" }, "-=0.75");

        gsap.to(".pr-orbit-a", { rotate: 360, duration: 52, repeat: -1, ease: "none" });
        gsap.to(".pr-orbit-b", { rotate: -360, duration: 68, repeat: -1, ease: "none" });
        gsap.to(".pr-orbit-c", { rotate: 360, duration: 92, repeat: -1, ease: "none" });
        gsap.to(".pr-art-core", { y: -8, duration: 3.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".pr-cta-orbit", { rotate: 360, duration: 100, repeat: -1, ease: "none" });

        gsap.utils.toArray<HTMLElement>(".pr-reveal").forEach((element) => {
          gsap.fromTo(element, { y: 34, autoAlpha: 0 }, {
            y: 0, autoAlpha: 1, duration: 0.85, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(".pr-discipline").forEach((element, index) => {
          gsap.fromTo(element, { x: -18, autoAlpha: 0 }, {
            x: 0, autoAlpha: 1, duration: 0.7, delay: index * 0.06, ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          });
        });

        const marquee = gsap.to(".pr-marquee-track", { xPercent: -50, duration: 34, repeat: -1, ease: "none" });
        const marqueeWrap = scope.querySelector(".pr-marquee-wrap");
        marqueeWrap?.addEventListener("mouseenter", () => marquee.pause());
        marqueeWrap?.addEventListener("mouseleave", () => marquee.resume());

        const magneticCleanups: (() => void)[] = [];
        if (desktop) {
          gsap.utils.toArray<HTMLElement>(".pr-magnetic").forEach((element) => {
            const xTo = gsap.quickTo(element, "x", { duration: 0.35, ease: "power3.out" });
            const yTo = gsap.quickTo(element, "y", { duration: 0.35, ease: "power3.out" });
            const move = (event: PointerEvent) => {
              const rect = element.getBoundingClientRect();
              xTo((event.clientX - rect.left - rect.width / 2) * 0.08);
              yTo((event.clientY - rect.top - rect.height / 2) * 0.08);
            };
            const reset = () => { xTo(0); yTo(0); };
            element.addEventListener("pointermove", move);
            element.addEventListener("pointerleave", reset);
            magneticCleanups.push(() => {
              element.removeEventListener("pointermove", move);
              element.removeEventListener("pointerleave", reset);
            });
          });
        }

        return () => {
          magneticCleanups.forEach((cleanup) => cleanup());
          marquee.kill();
          ScrollTrigger.getAll().forEach((trigger) => {
            if (scope.contains(trigger.trigger as Node)) trigger.kill();
          });
        };
      });
      return () => media.revert();
    }, scope);

    return () => context.revert();
  }, [page]);

  return (
    <main className={"pr-site pr-page-" + page} ref={root}>
      <div className="pr-route-curtain" aria-hidden="true" />
      <div className="pr-grain" aria-hidden="true" />
      <div className="pr-ambient-glow" aria-hidden="true" />
      <Header page={page} />
      {page === "home" ? <HomePage /> : page === "about" ? <AboutPage /> : page === "expertise" ? <ExpertisePage /> : <ContactPage />}
      <Footer />
    </main>
  );
}
