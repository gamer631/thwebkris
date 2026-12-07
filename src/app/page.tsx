import { ArrowDown, ArrowUpRight, Github, MoveUpRight, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { HeroExperience } from "@/components/hero-experience";
import { MotionSystem } from "@/components/motion-system";
import { InteractiveCursor } from "@/components/interactive-cursor";
import { GitHubActivity } from "@/components/github-activity";
import { SoundReactive } from "@/components/sound-reactive";
import { ContactForm } from "@/components/contact-form";

const principles = [
  { number: "01", title: "Curiosity first", copy: "Follow difficult questions. Learn the fundamentals. Keep experimenting." },
  { number: "02", title: "Make it real", copy: "Turn ideas into working prototypes, useful tools and open-source software." },
  { number: "03", title: "Details matter", copy: "Treat performance, accessibility and interaction as part of the craft." },
];

export default function HomePage() {
  const [firstName, lastName] = profile.name.split(" ");

  return (
    <>
      <MotionSystem />
      <InteractiveCursor />
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-topline">
            <span><span className="status-pulse" /> INDEPENDENT CREATIVE DEVELOPER</span>
            <span>BASED IN NEPAL <span className="topline-cross">✳</span> AVAILABLE WORLDWIDE</span>
          </div>
          <div className="hero-content">
            <p className="eyebrow hero-kicker"><span className="eyebrow-line" /> DESIGNING BEYOND THE EXPECTED</p>
            <h1 id="hero-title">
              <span className="hero-name-mask"><span className="hero-name-line">{firstName?.toUpperCase()}</span></span>
              <span className="hero-second-line hero-name-mask"><span className="hero-name-line">{lastName?.toUpperCase()}<span className="hero-period">✳</span></span></span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-role">{profile.role}<span> / 2026</span></p>
              <p className="hero-statement">{profile.statement}</p>
              <a className="round-link magnetic" href="#work" aria-label="Explore selected work"><ArrowDown size={20} /></a>
            </div>
          </div>
          <HeroExperience />
          <div className="hero-coordinate">27°42&apos;N<br />85°19&apos;E</div>
          <div className="hero-side-note">DIGITAL CRAFT / INDEPENDENT THINKING / CONTINUOUS EXPERIMENTATION</div>
          <div className="hero-footer">
            <span>SCROLL TO EXPLORE <span className="scroll-dash">↓</span></span>
            <span>SOFTWARE · INTERACTION · EMERGING TECHNOLOGY</span>
          </div>
        </section>

        <div className="ticker" aria-label="Areas of interest">
          <div className="ticker-track"><span>BUILD WITH INTENT</span><i>✳</i><span>BREAK THE ROUTINE</span><i>✳</i><span>MAKE THE FUTURE TANGIBLE</span><i>✳</i><span>BUILD WITH INTENT</span><i>✳</i><span>BREAK THE ROUTINE</span><i>✳</i><span>MAKE THE FUTURE TANGIBLE</span><i>✳</i></div>
        </div>

        <section className="content-section section-wrap about-section" id="about">
          <SectionHeading index="01" eyebrow="THE PERSON BEHIND THE PIXELS" title="Curiosity into creation." description="A builder's mindset, an experimental approach, and a belief that technology should move people forward." />
          <div className="about-grid">
            <div className="about-lead-wrap"><span className="giant-quote">“</span><p className="about-lead">I&apos;m Pujan — a developer from Nepal, drawn to the space where <span>technology meets imagination.</span></p></div>
            <div className="about-copy">
              <p>My interests span web engineering, Python, AI and machine learning, security research, and the details that make an interface feel alive.</p>
              <p>I learn by building: turning ambitious ideas into experiments, working software and open-source projects. The goal is not to follow the usual path. It is to create work that has a reason to exist.</p>
              <a className="text-link magnetic" href={profile.github} target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="principles-grid">{principles.map((item) => <article className="principle-card" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
        </section>

        <section className="content-section section-wrap capabilities-section" id="capabilities">
          <SectionHeading index="02" eyebrow="TOOLS, SYSTEMS & CRAFT" title="A growing toolkit." description="Technologies and disciplines I work with or actively explore. No inflated proficiency scores." />
          <div className="skills-grid">
            {skillGroups.map((group, index) => <article className="skill-group" key={group.label}><span className="skill-group-index">0{index + 1} / FIELD</span><h3>{group.label}</h3><div className="tag-list">{group.items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div><span className="skill-card-orbit">✳</span></article>)}
          </div>
        </section>

        <section className="content-section section-wrap work-section" id="work">
          <SectionHeading index="03" eyebrow="SELECTED WORK / EXPERIMENTS" title="Ideas made tangible." description="A selection of projects and engineering experiments. Status labels distinguish active development from repository foundations." />
          <div className="projects-list">
            {projects.map((project, index) => <article className="project-card" key={project.number}>
              <div className="project-visual" aria-hidden="true"><span className="project-visual-index">0{index + 1}</span><div className={`project-visual-shape project-shape-${index % 3}`}><span /></div><span className="project-visual-caption">EXPERIMENT / {project.number}</span></div>
              <span className="project-number">{project.number}</span>
              <div className="project-main"><span className="project-category">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div>
              <div className="project-action"><span className="project-status">{project.status}</span><a href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository`}><MoveUpRight size={20} /></a></div>
            </article>)}
          </div>
        </section>

        <section className="content-section section-wrap journey-section" id="journey">
          <SectionHeading index="04" eyebrow="THE PROCESS" title="Always becoming." description="A work in progress is still progress. The focus is on learning deeply and shipping useful things." />
          <div className="journey-layout"><div className="journey-statement"><span className="eyebrow">CURRENT DIRECTION</span><h3>Learn.<br /><em>Experiment.</em><br />Build.</h3></div><div className="journey-copy"><p>Currently focused on strengthening the foundations of software engineering while exploring AI, machine learning and interactive experiences.</p><div className="journey-line"><span className="journey-dot" /><div><span className="eyebrow">ONGOING</span><h4>Independent learning & open-source development</h4><p>Building projects, documenting experiments and improving through iteration.</p></div></div><p className="muted-note">Verified employment history and dated milestones will be added when confirmed.</p></div></div>
        </section>

        <section className="content-section section-wrap proof-section" id="proof">
          <SectionHeading index="05" eyebrow="PROOF OF WORK" title="Earned, never invented." description="A transparent record of learning, completed credentials and milestones." />
          <div className="proof-panel"><Sparkles size={24} /><div><h3>Achievements & certificates</h3><p>Verified credentials and completed achievements will be displayed here with their original issuer and verification links. No placeholder certificates or unverified claims.</p></div><span className="proof-index">05 / RECORD</span></div>
        </section>

        <section className="content-section section-wrap github-section" id="github">
          <SectionHeading index="06" eyebrow="OPEN SOURCE / IN PUBLIC" title="Work in the open." />
          <div className="github-panel"><div className="github-icon"><Github size={30} /></div><div><span className="eyebrow">GITHUB / GAMER631</span><h3>Experiments, repositories<br />and things in progress.</h3><p>Follow the code, not just the showcase.</p></div><a className="circle-arrow magnetic" href={profile.github} target="_blank" rel="noreferrer" aria-label="Visit GitHub profile"><ArrowUpRight size={21} /></a></div>
          <GitHubActivity />
        </section>

        <section className="content-section section-wrap sound-section" id="sound"><SectionHeading index="08" eyebrow="INTERACTIVE EXPERIMENT" title="A signal you can feel." description="An optional, permission-based audio experiment. Your microphone stays in this browser session." /><SoundReactive /></section>

        <section className="contact-section section-wrap" id="contact">
          <span className="eyebrow">07 / HAVE SOMETHING IN MIND?</span>
          <p className="contact-overline">GOOD IDEAS START WITH A CONVERSATION.</p>
          <h2>Let&apos;s make<br /><span>something matter.</span></h2>
          <div className="contact-bottom"><p>Open to thoughtful collaborations, learning opportunities and interesting technical challenges.</p><div className="contact-form-wrap"><ContactForm /></div></div>
          <span className="contact-watermark">PR.</span>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="footer-brand" href="#top">PR<span>.</span></a><span>DESIGNED & BUILT BY PUJAN RAUT</span><a href="#top">BACK TO TOP ↑</a></footer>
    </>
  );
}
