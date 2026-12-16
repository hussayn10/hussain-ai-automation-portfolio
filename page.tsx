
"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bot, Braces, Check,
  ChevronRight, Code2, Workflow, Mail, MessageCircle, Network,
  Sparkles, Zap, Menu
} from "lucide-react";

const projects = [
  {
    number: "01",
    type: "LEAD MANAGEMENT",
    title: "AI Lead Qualification",
    description:
      "An AI-assisted workflow that reviews incoming leads, evaluates their intent and budget, assigns a lead status, and supports a structured follow-up process.",
    stack: ["n8n", "Google Sheets", "Gemini API"],
    icon: Network,
    image: "/AI Lead Qualification & Follow-up.png",
    imageAlt: "n8n workflow showing a webhook, AI Agent with Google Gemini, Google Sheets append row, and a successful hot lead qualification result.",
    imageCaption: "Webhook · AI lead scoring · Google Sheets · Successful test",
  },
  {
    number: "02",
    type: "AI ASSISTANT · MCP",
    title: "Weather Information Assistant",
    description:
      "A conversational assistant connected to live weather data through an MCP-enabled workflow, turning location inputs into useful weather responses.",
    stack: ["n8n", "MCP", "Open-Meteo API"],
    icon: Bot,
    image: "/AI Weather Assistant HTTP+MCP.png",
    imageAlt: "n8n AI Weather Assistant workflow showing an AI Agent connected to Google Gemini, an MCP Client and an HTTP Request to Open-Meteo.",
    imageCaption: "AI assistant · MCP client · Open-Meteo API",
  },
  {
    number: "03",
    type: "CUSTOM CHATBOT",
    title: "Fitness Gym Chatbot",
    description:
      "A gym information assistant designed to answer common questions about memberships, personal training, opening hours and consultations.",
    stack: ["n8n", "AI", "Workflow Logic"],
    icon: MessageCircle,
    image: "/Fitness Gym- AI chatbot Workflow.png",
    imageAlt: "n8n fitness gym chatbot workflow showing a chat trigger, AI Agent, Google Gemini Chat Model and Simple Memory.",
    imageCaption: "Chat trigger · AI agent · Conversation memory",
  },
  {
    number: "04",
    type: "FORM AUTOMATION",
    title: "Form-to-Workflow Automation",
    description:
      "A form-driven workflow that moves submitted information into connected business tools and triggers follow-up actions.",
    stack: ["Zapier", "Google Sheets", "Gmail"],
    icon: Workflow,
    image: "/Form-to-Team Workflow Zaps.png",
    imageAlt: "Zapier workflow connecting a new Google Forms response to a Google Sheets row and a Gmail email action.",
    imageCaption: "Zapier workflow draft · Google Forms → Sheets → Gmail",
  },
];

const capabilities = [
  { title: "Workflow automation", detail: "Multi-step workflows, triggers, filters and conditional logic.", icon: Workflow },
  { title: "AI-powered systems", detail: "AI-assisted processes, chatbots and task-focused assistants.", icon: Sparkles },
  { title: "API integrations", detail: "HTTP requests, REST APIs, webhooks and connected services.", icon: Braces },
  { title: "Business operations", detail: "Lead handling, HR processes, content workflows and admin tasks.", icon: Network },
];

const tools = [
  "n8n", "Make.com", "Zapier", "Webhooks", "HTTP / REST APIs",
  "JSON", "Google Sheets", "Gmail", "AI model integrations",
  "Conditional logic"
];

export default function Home() {
  return (
    <main>
      <nav className="nav-shell">
        <a href="#home" className="brand">
          <span className="brand-mark">H.</span>
          <span>HUSSAIN<span className="muted-brand">.DEV</span></span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-cta" href="#contact">
          Let's talk <ArrowUpRight size={15}/>
        </a>

        <a className="mobile-menu" href="#contact" aria-label="Go to contact">
          <Menu size={21}/>
        </a>
      </nav>

      <section id="home" className="hero section-wrap">
        <div className="hero-copy">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .5 }}
            className="eyebrow"
          >
            <span className="pulse-dot"/>
            AI AUTOMATION ENGINEER
            <span className="eyebrow-line"/>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .08 }}
          >
            I build systems<br/>
            that <span className="gradient-text">work smarter.</span>
          </motion.h1>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .16 }}
          >
            I’m Hussain — an AI Automation Engineer with around one year of hands-on experience building intelligent workflows, business automations, chatbots and API integrations.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .3 }}
          >
            <a className="button-primary" href="#work">
              Explore my work <ArrowUpRight size={17}/>
            </a>
            <a className="button-ghost" href="#contact">
              Get in touch <ArrowDownRight size={16}/>
            </a>
          </motion.div>

          <div className="hero-meta">
            <span><span className="meta-dot"/> Building practical AI workflows</span>
            <span>Based in Pakistan · Working remotely</span>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: .94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: .7, delay: .15 }}
        >
          <div className="visual-glow"/>
          <div className="orbit orbit-one"/>
          <div className="orbit orbit-two"/>

          <div className="core-card">
            <div className="core-top">
              <span className="core-label">AUTOMATION CORE</span>
              <span className="core-status"><i/> ACTIVE</span>
            </div>

            <div className="core-icon">
              <Bot size={37} strokeWidth={1.4}/>
            </div>

            <div className="core-title">
              Intelligence in motion
              <span>AI · Logic · Integration</span>
            </div>

            <div className="flow-lines">
              <div className="flow-node">
                <span className="node-icon"><Zap size={15}/></span>
                <span><b>Trigger</b><small>Event received</small></span>
                <Check size={15} className="check"/>
              </div>

              <div className="connector-line"/>

              <div className="flow-node">
                <span className="node-icon"><Sparkles size={15}/></span>
                <span><b>AI processing</b><small>Data interpreted</small></span>
                <Check size={15} className="check"/>
              </div>

              <div className="connector-line"/>

              <div className="flow-node">
                <span className="node-icon"><Network size={15}/></span>
                <span><b>Action</b><small>Tools connected</small></span>
                <Check size={15} className="check"/>
              </div>
            </div>
          </div>

          <div className="floating-tag tag-top">
            <span className="tag-pip"/> n8n · Make · Zapier
          </div>
          <div className="floating-tag tag-bottom">
            <Code2 size={14}/> APIs & Webhooks
          </div>
        </motion.div>
      </section>

      <div className="ticker">
        <div className="ticker-track">
          {[
            "AUTOMATE THE REPEATABLE",
            "CONNECT YOUR TOOLS",
            "MAKE DATA WORK",
            "BUILD WITH AI",
            "AUTOMATE THE REPEATABLE",
            "CONNECT YOUR TOOLS",
            "MAKE DATA WORK",
            "BUILD WITH AI"
          ].map((x, i) => (
            <span key={i}>{x}<i>✳</i></span>
          ))}
        </div>
      </div>

      <section id="about" className="section-wrap section-block">
        <div className="section-kicker">01 / ABOUT</div>

        <div className="about-grid">
          <h2>
            Less manual work.<br/>
            <span className="dim-text">More meaningful work.</span>
          </h2>

          <div className="about-text">
            <p>
              I turn repetitive processes into connected, dependable workflows. My work combines automation platforms, AI services and APIs to help simplify the way teams handle everyday operations.
            </p>

            <p>
              From conditional workflows to chatbot experiences, I focus on understanding the process first — then building an automation that makes it clearer, faster and easier to manage.
            </p>

            <div className="experience-line">
              <span className="experience-number">~1</span>
              <span>
                <b>Year of hands-on experience</b>
                <small>Learning, building and improving real workflow projects.</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section-wrap section-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">02 / CAPABILITIES</div>
            <h2>What I <span className="gradient-text">build.</span></h2>
          </div>
          <p>
            Practical automation capabilities, connected around the way a business actually works.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map((item, i) => (
            <motion.article
              key={item.title}
              className="cap-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * .07 }}
            >
              <div className="cap-icon"><item.icon size={20}/></div>
              <div className="cap-index">0{i + 1}</div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <ChevronRight size={17} className="cap-arrow"/>
            </motion.article>
          ))}
        </div>

        <div className="tools-panel">
          <div className="tools-title">TOOLS & TECHNOLOGIES</div>
          <div className="tool-list">
            {tools.map(tool => <span key={tool}>{tool}</span>)}
          </div>
        </div>
      </section>

      <section id="work" className="section-wrap section-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">03 / SELECTED WORK</div>
            <h2>Built to <span className="gradient-text">solve.</span></h2>
          </div>
          <p>
            A selection of workflow projects across lead management, AI assistants, chatbots and business processes.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project, i) => (
            <motion.article
              key={project.number}
              className="project-row"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * .07 }}
            >
              <div className="project-number">{project.number}</div>

              <div className="project-icon">
                <project.icon size={23}/>
              </div>

              <div className="project-main">
                <div className="project-type">{project.type}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-stack">
                  {project.stack.map(s => <span key={s}>{s}</span>)}
                </div>

                {project.image && (
                  <figure className="project-screenshot">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                    />
                    <figcaption>{project.imageCaption}</figcaption>
                  </figure>
                )}
              </div>

              <div className="project-arrow">
                <ArrowUpRight size={19}/>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="project-note">
          Screenshots show the actual workflow setups for these portfolio projects. Each project highlights a practical automation use case and its connected tools.
        </p>
      </section>

      <section className="section-wrap services-section">
        <div className="section-kicker">04 / HOW I CAN HELP</div>
        <h2>
          Automation that fits<br/>
          <span className="gradient-text">your workflow.</span>
        </h2>

        <div className="service-tags">
          <span>Business process automation</span>
          <span>HR workflow automation</span>
          <span>Content automation</span>
          <span>AI chatbots</span>
          <span>Conditional workflows</span>
          <span>API & webhook integrations</span>
        </div>
      </section>

      <section id="contact" className="section-wrap contact-section">
        <div className="contact-card">
          <div className="contact-orb"/>
          <div className="section-kicker">05 / CONTACT</div>
          <h2>
            Have a process<br/>
            to <span className="gradient-text">automate?</span>
          </h2>

          <p>
            Tell me what’s slowing your workflow down. Let’s explore a smarter way to handle it.
          </p>

          <div className="contact-actions">
            <a
              className="button-primary"
              href="mailto:smartflowautomations.pk@gmail.com"
            >
              Start a conversation <ArrowUpRight size={17}/>
            </a>

            <a
              className="contact-email"
              href="mailto:smartflowautomations.pk@gmail.com"
            >
              <Mail size={16}/> smartflowautomations.pk@gmail.com
            </a>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a href="#home" className="brand">
          <span className="brand-mark">H.</span>
          <span>HUSSAIN<span className="muted-brand">.DEV</span></span>
        </a>

        <span>Designed around intelligent workflows.</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <small>© {new Date().getFullYear()} Hussain. All rights reserved.</small>
      </footer>
    </main>
  );
}
