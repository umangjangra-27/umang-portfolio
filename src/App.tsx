
import type { ReactNode } from "react";

import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MoveUpRight,
  Sparkles,
  Code2,
  Layers3,
  Cpu,
  ExternalLink,
} from "lucide-react";

import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Scene from "./components/Scene";
import Reveal from "./components/Reveal";

const skills = [
  { name: "C", group: "Programming" },
  { name: "Python", group: "Programming" },
  { name: "JavaScript", group: "Web" },
  { name: "HTML & CSS", group: "Web" },
  { name: "React", group: "Learning" },
  { name: "Git & GitHub", group: "Tools" },
  { name: "Problem solving", group: "Core" },
  { name: "AI / ML", group: "Exploring" },
];

const projects = [
  {
    number: "01",
    title: "RelayPoint",
    type: "TEAM HANDOVER / HACKATHON PROJECT",
    description:
      "A system designed to turn scattered project activity into a useful handover when a team member leaves.",
    stack: ["React", "TypeScript", "FastAPI"],
    link: "https://github.com/umangjangra-27/RelayPoint",
    accent: "project-blue",
  },
  {
    number: "02",
    title: "BizPilot AI",
    type: "AI-POWERED PRODUCT / IN DEVELOPMENT",
    description:
      "An ambitious business platform concept exploring AI assistance, connected workflows and practical business tools.",
    stack: ["React", "TypeScript", "FastAPI", "Supabase"],
    link: "https://github.com/umangjangra-27",
    accent: "project-green",
  },
];

function SectionHeading({
  eyebrow,
  title,
  index,
}: {
  eyebrow: string;
  title: ReactNode;
  index: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <span>{index}</span> / {eyebrow}
      </span>
      <h2>{title}</h2>
    </div>
  );
}

export default function App() {
  return (
    <>
      <div className="grain" />

      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="hero section-pad" id="home">
          <div className="hero-copy">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              COMPUTER SCIENCE & ENGINEERING · AI / ML
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
            >
              Building ideas
              <br />
              into <em>experiences.</em>
            </motion.h1>

            <motion.p
              className="hero-intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              I'm Umang — a computer science student exploring software
              engineering, artificial intelligence and the craft of building
              useful things.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <a className="button button-dark" href="#work">
                Explore my work <ArrowUpRight size={16} />
              </a>

              <a className="text-link" href="#about">
                A little about me <ArrowDown size={15} />
              </a>
            </motion.div>

            <div className="hero-footnote">
              <span className="status-dot" />
              OPEN TO LEARNING & COLLABORATION
            </div>
          </div>

          <div className="hero-art">
            <Scene />

            <div className="art-caption">
              <span>FIG. 01</span>
              <span>Curiosity in motion</span>
            </div>
          </div>

          <div className="hero-index">PORTFOLIO — 2026</div>
        </section>

        {/* INTRO STRIP */}
        <section className="intro-strip">
          <p>
            Curious by nature. <em>Engineer in progress.</em>
          </p>

          <span>BASED IN INDIA · CONNECTED GLOBALLY</span>
        </section>

        {/* ABOUT SECTION */}
        <section className="about section-pad" id="about">
          <Reveal>
            <SectionHeading
              index="01"
              eyebrow="THE PERSON BEHIND THE CODE"
              title={
                <>
                  A little about <em>me.</em>
                </>
              }
            />
          </Reveal>

          <div className="about-grid">
            <Reveal className="about-lead">
              <p className="large-copy">
                I enjoy understanding how things work — then using that
                understanding to build something meaningful.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="about-body">
              <p>
                I'm pursuing a B.Tech in Computer Science and Engineering with
                an interest in Artificial Intelligence and Machine Learning.
                My current focus is strengthening my programming foundations
                while building practical projects.
              </p>

              <p>
                I learn best by making things, solving problems, collaborating
                with others and reflecting on what can be improved. I'm
                especially interested in the intersection of software
                engineering, AI and research-driven innovation.
              </p>

              <a
                className="inline-link"
                href="https://github.com/umangjangra-27"
                target="_blank"
                rel="noreferrer"
              >
                Explore my GitHub <MoveUpRight size={15} />
              </a>
            </Reveal>
          </div>

          <div className="values-row">
            <div>
              <Sparkles />
              <strong>Curiosity</strong>
              <span>Ask better questions</span>
            </div>

            <div>
              <Code2 />
              <strong>Building</strong>
              <span>Learn by doing</span>
            </div>

            <div>
              <Layers3 />
              <strong>Consistency</strong>
              <span>Improve every iteration</span>
            </div>

            <div>
              <Cpu />
              <strong>Exploration</strong>
              <span>Stay open to what's next</span>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="skills section-pad">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="TOOLS I WORK WITH"
              title={
                <>
                  Learning, building, <em>growing.</em>
                </>
              }
            />
          </Reveal>

          <div className="skills-layout">
            <Reveal className="skills-note">
              <p>
                My toolkit is evolving. These are technologies and areas I'm
                working with or actively exploring.
              </p>

              <span className="mono-note">CURRENT TOOLKIT / 2026</span>
            </Reveal>

            <div className="skill-cloud">
              {skills.map((skill, i) => (
                <Reveal key={skill.name} delay={i * 0.035}>
                  <div className="skill-chip">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <strong>{skill.name}</strong>
                    <small>{skill.group}</small>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="work section-pad" id="work">
          <Reveal>
            <SectionHeading
              index="03"
              eyebrow="SELECTED EXPLORATIONS"
              title={
                <>
                  Things I've <em>built.</em>
                </>
              }
            />
          </Reveal>

          <div className="project-list">
            {projects.map((project) => (
              <Reveal key={project.number}>
                <article className={`project-card ${project.accent}`}>
                  <div className="project-number">{project.number}</div>

                  <div className="project-content">
                    <p className="eyebrow">{project.type}</p>

                    <h3>{project.title}</h3>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <div className="tag-row">
                      {project.stack.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View project <ExternalLink size={14} />
                    </a>
                  </div>

                  <div className="project-visual" aria-hidden="true">
                    <div className="visual-orbit orbit-a" />
                    <div className="visual-orbit orbit-b" />

                    <div className="visual-core">
                      <span>{project.number}</span>
                    </div>

                    <div className="visual-label">SELECTED WORK</div>
                  </div>

                  <ArrowUpRight className="project-arrow" />
                </article>
              </Reveal>
            ))}
          </div>

          <p className="project-footnote">
            More experiments and code live on{" "}
            <a
              href="https://github.com/umangjangra-27"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={12} />
            </a>
            .
          </p>
        </section>

        {/* JOURNEY SECTION */}
        <section className="journey section-pad" id="journey">
          <Reveal>
            <SectionHeading
              index="04"
              eyebrow="THE ROAD SO FAR"
              title={
                <>
                  Always in <em>progress.</em>
                </>
              }
            />
          </Reveal>

          <div className="journey-grid">
            <Reveal className="journey-card">
              <span className="eyebrow">EDUCATION</span>

              <h3>B.Tech — Computer Science & Engineering</h3>

              <p>Panipat Institute of Engineering and Technology (PIET)</p>

              <span className="journey-meta">
                AI & ML · UNDERGRADUATE
              </span>
            </Reveal>

            <Reveal delay={0.1} className="journey-card journey-highlight">
              <span className="eyebrow">HACKATHON</span>

              <h3>CodePunethinkers</h3>

              <p>National Finalist · 7th rank</p>

              <span className="journey-meta">
                TEAMWORK · PROBLEM SOLVING · BUILDING
              </span>
            </Reveal>

            <Reveal delay={0.2} className="journey-card">
              <span className="eyebrow">WORKSHOP</span>

              <h3>YES+ Workshop</h3>

              <p>
                Participated in a workshop focused on personal development and
                learning.
              </p>

              <span className="journey-meta">PERSONAL GROWTH</span>
            </Reveal>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact section-pad" id="contact">
          <Reveal>
            <span className="eyebrow">05 / HAVE A GOOD IDEA?</span>

            <h2>
              Let's make
              <br />
              <em>something matter.</em>
            </h2>

            <p>
              I'm always interested in learning from people, exchanging ideas
              and exploring meaningful projects.
            </p>

            <a className="button button-light" href="mailto:hello@example.com">
              Say hello <ArrowUpRight size={16} />
            </a>

            <div className="contact-orb" aria-hidden="true" />
          </Reveal>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a className="wordmark" href="#home">
          Umang Jangra
        </a>

        <span>DESIGNED & BUILT WITH CURIOSITY · © 2026 UMANG</span>

        <div className="socials">
          <a
            href="https://github.com/umangjangra-27"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github />
          </a>

          <a
  href="https://www.linkedin.com/in/umang-jangra-581176416/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Umang Jangra LinkedIn Profile"
>
  <Linkedin />
</a>
          <a href="mailto:umangjangra57@gmail.com" aria-label="Email">
            <Mail />
          </a>
        </div>
      </footer>
    </>
  );
}
