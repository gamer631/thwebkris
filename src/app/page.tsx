import { ArrowDown, ArrowUpRight, Github, MoveUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { HeroExperience } from "@/components/hero-experience";
import { MotionSystem } from "@/components/motion-system";
import { InteractiveCursor } from "@/components/interactive-cursor";

export default function HomePage() {
  const [firstName, lastName] = profile.name.split(" ");

  return (
    <>
      <MotionSystem />
      <InteractiveCursor />
    <>
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-topline">
            <span><span className="status-pulse" /> INDEPENDENT DIGITAL CREATOR</span>
            <span>NEPAL · {new Date().getFullYear()}</span>
          </div>

          <div className="hero-content">
            <p className="eyebrow hero-kicker">DESIGNING WHAT&apos;S NEXT</p>
            <h1 id="hero-title">
              <span className="hero-name-mask"><span className="hero-name-line">{firstName?.toUpperCase()}</span></span>
              <span className="hero-second-line hero-name-mask"><span className="hero-name-line">{lastName?.toUpperCase()}<span className="hero-period">.</span></span></span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-role">{profile.role}</p>
              <p className="hero-statement">{profile.statement}</p>
              <a className="round-link" href="#work" aria-label="Explore selected work">
                <ArrowDown size={20} />
              </a>
            </div>
          </div>

          <HeroExperience />
          <div className="hero-footer">
            <span>SCROLL TO EXPLORE</span>
            <span>SOFTWARE · INTERACTION · EXPERIMENTATION</span>
          </div>
        </section>

        <section className="content-section section-wrap" id="about">
          <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title="Curiosity into creation." />
          <div className="about-grid">
            <p className="about-lead">
              I&apos;m Krish — a developer from Nepal interested in building useful,
              thoughtful and visually distinctive digital products.
            </p>
            <div className="about-copy">
              <p>
                My interests span web engineering, Python, AI and machine learning,
                security research, and the details that make an interface feel alive.
              </p>
              <p>
                I enjoy learning by building: turning ambitious ideas into experiments,
                working software and open-source projects.
              </p>
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
                Explore my GitHub <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="capabilities">
          <SectionHeading
            index="02"
            eyebrow="TOOLS & CRAFT"
            title="A growing toolkit."
            description="Technologies and disciplines I work with or actively explore. No inflated proficiency scores."
          />
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-group" key={group.label}>
                <span className="skill-group-index">0{index + 1}</span>
                <h3>{group.label}</h3>
                <div className="tag-list">
                  {group.items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap" id="work">
          <SectionHeading
            index="03"
            eyebrow="SELECTED WORK"
            title="Built while exploring."
            description="A selection of projects and engineering experiments. Status labels distinguish active development from repository foundations."
          />
          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                </div>
                <div className="project-action">
                  <span className="project-status">{project.status}</span>
                  <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository`}>
                    <MoveUpRight size={20} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap" id="journey">
          <SectionHeading index="04" eyebrow="THE PROCESS" title="Always becoming." />
          <div className="placeholder-panel">
            <span className="panel-symbol">↗</span>
            <div>
              <h3>Learning through building.</h3>
              <p>Verified experience, milestones and dates will be added as they are confirmed. No invented job titles or timelines.</p>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="proof">
          <SectionHeading index="05" eyebrow="PROOF OF WORK" title="Progress, documented." />
          <div className="placeholder-panel">
            <span className="panel-symbol">✳</span>
            <div>
              <h3>Achievements & certificates</h3>
              <p>Only verifiable credentials and completed achievements will appear here.</p>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="github">
          <SectionHeading index="06" eyebrow="OPEN SOURCE" title="Work in the open." />
          <div className="github-panel">
            <div className="github-icon"><Github size={30} /></div>
            <div>
              <span className="eyebrow">GITHUB / GAMER631</span>
              <h3>Experiments, repositories<br />and things in progress.</h3>
            </div>
            <a className="circle-arrow" href={profile.github} target="_blank" rel="noreferrer" aria-label="Visit GitHub profile">
              <ArrowUpRight size={21} />
            </a>
          </div>
          <p className="muted-note">Live contribution statistics will be integrated only when they can be fetched and verified reliably.</p>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <span className="eyebrow">07 / HAVE SOMETHING IN MIND?</span>
          <h2>Let&apos;s make<br /><span>something matter.</span></h2>
          <p>Open to thoughtful collaborations, learning opportunities and interesting technical challenges.</p>
          <a className="contact-cta" href={profile.github} target="_blank" rel="noreferrer">
            Connect on GitHub <ArrowUpRight size={18} />
          </a>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="footer-brand" href="#top">PR<span>.</span></a>
        <span>DESIGNED & BUILT BY PUJAN RAUT</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}