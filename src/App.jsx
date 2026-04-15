import React from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Mail,
  Code2,
  Database,
  GitBranch,
  Zap,
  Briefcase,
  ClipboardCheck,
  Bug,
  ScrollText,
} from 'lucide-react';
import ThreeBackground from './components/ThreeBackground';
import { GlassCard, GlassButton, Navbar } from './components/UI';
import GlassSection from './components/GlassSection';
import FeaturesSection from './components/FeaturesSection';
import TestimonialsSection from './components/TestimonialsSection';
import './styles/main.css';
import './index.css';

const skillGroups = [
  {
    title: 'Manual QA',
    description: 'Test planning, exploratory testing, regression suites, acceptance criteria validation.',
    tags: ['Functional Testing', 'Regression Testing', 'Test Design', 'Bug Triage'],
  },
  {
    title: 'Automation',
    description: 'UI and regression automation with Selenium, Cypress, Playwright, and reusable test scripts.',
    tags: ['Selenium', 'Cypress', 'Playwright', 'Smoke Tests'],
  },
  {
    title: 'API Testing',
    description: 'REST validation, authentication, data contract checks, Postman collections, and backend coverage.',
    tags: ['Postman', 'REST', 'JSON Schema', 'API Validation'],
  },
  {
    title: 'Agile QA',
    description: 'Sprint testing, backlog refinement, definition of done, and QA support for daily standups.',
    tags: ['Scrum', 'JIRA', 'Story Testing', 'Release Gates'],
  },
];

const tools = ['Selenium', 'Cypress', 'Playwright', 'Postman', 'REST Assured', 'JIRA', 'GitHub Actions', 'Jenkins', 'JMeter', 'BrowserStack'];

const projects = [
  {
    title: 'E-commerce Checkout QA',
    summary: 'Validated checkout, payment, coupon, and order flows for a high-volume retail web application to minimize abandoned carts.',
    focus: 'End-to-end functional and regression testing with automation and API validation.',
    tools: ['Selenium', 'Postman', 'JIRA', 'GitHub Actions'],
    result: 'Reduced release defects by 40% and improved checkout reliability for promotional launches.',
  },
  {
    title: 'SaaS Dashboard API QA',
    summary: 'Tested analytics dashboards, role-based access, and data refresh flows for a B2B SaaS insights platform.',
    focus: 'Dashboard scenario coverage with Cypress UI regression and Postman REST validation.',
    tools: ['Cypress', 'Playwright', 'Postman', 'JIRA'],
    result: 'Eliminated 15% of API regression failures before production deployment.',
  },
  {
    title: 'Mobile Web App Release QA',
    summary: 'Verified mobile-responsive workflows for field technicians and reduced cross-device defects before release.',
    focus: 'Compatibility testing, UI smoke automation, and JMeter load checks for mobile web.',
    tools: ['Selenium', 'JMeter', 'Postman', 'BrowserStack'],
    result: 'Improved mobile stability with faster defect discovery and turnaround.',
  },
];

const testCases = [
  {
    id: 'TC-101',
    title: 'Checkout payment validation',
    objective: 'Verify checkout succeeds for valid card and coupon flow.',
    steps: ['Open checkout page', 'Add valid card details', 'Apply discount coupon', 'Submit order'],
    expected: 'Order is confirmed and success message displays.',
  },
  {
    id: 'TC-207',
    title: 'Dashboard access by user role',
    objective: 'Confirm role-based dashboard widgets appear correctly for standard and admin users.',
    steps: ['Login as standard user', 'Open dashboard', 'Validate visible widgets', 'Repeat for admin user'],
    expected: 'Users see the expected widgets and no unauthorized features.',
  },
];

const bugReports = [
  {
    id: 'BUG-215',
    title: 'Login fails on special character password',
    severity: 'High',
    priority: 'P1',
    steps: ['Open login page', 'Enter valid email', 'Enter password with #$% characters', 'Click login'],
    actual: 'Login request returns 500 server error.',
    expected: 'User should log in successfully and reach the dashboard.',
  },
  {
    id: 'BUG-309',
    title: 'Coupon code accepted twice in checkout',
    severity: 'Medium',
    priority: 'P2',
    steps: ['Add item to cart', 'Apply coupon', 'Re-open cart', 'Apply same coupon again'],
    actual: 'Discount is applied a second time.',
    expected: 'Coupon should not apply twice and an error message should show.',
  },
];

const certifications = ['ISTQB Foundation Level', 'Certified Agile Tester', 'Postman Student Expert', 'Selenium WebDriver Training'];

const experienceItems = [
  {
    title: 'QA Tester',
    company: 'Fintech Product Team',
    date: '2025 – Present',
    bullets: [
      'Built regression suites and reusable test cases for secure customer workflows.',
      'Managed JIRA defects and coordinated release readiness with product and dev teams.',
      'Introduced CI/CD test gates using GitHub Actions for faster validation.',
    ],
  },
  {
    title: 'QA Analyst',
    company: 'SaaS Startup',
    date: '2024 – 2025',
    bullets: [
      'Owned API and UI validation for analytics dashboards and data endpoints.',
      'Delivered structured bug reporting and QA artifacts for sprint planning.',
      'Executed cross-browser compatibility and mobile web regression checks.',
    ],
  },
];

const achievements = [
  { metric: '50+', label: 'Issues discovered across releases' },
  { metric: '30+', label: 'Reusable test cases built' },
  { metric: '12', label: 'Automation scripts deployed' },
  { metric: '4', label: 'Certifications completed' },
];

const artifacts = [
  {
    title: 'Test Case Templates',
    icon: ClipboardCheck,
    description: 'Structured QA test cases for regression, functional, and API validation.',
  },
  {
    title: 'Bug Report Samples',
    icon: Bug,
    description: 'Clear defect reporting with severity, reproduction, and expected outcomes.',
  },
  {
    title: 'API Validation Samples',
    icon: ScrollText,
    description: 'Postman scenarios and REST response checks for backend stability.',
  },
  {
    title: 'Automation Snippets',
    icon: Code2,
    description: 'Selenium and Cypress automation examples for core QA workflows.',
  },
];

const App = () => {
  return (
    <div className="portfolio-root">
      <ThreeBackground />
      <Navbar />

      <main>
        <section className="page-section hero-section" id="home">
          <div className="hero">
            <div className="hero__content">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="hero__eyebrow">QA Tester Portfolio</p>
                <h1 className="hero__title">
                  Premium QA testing with automation, API validation, and polished defect reporting.
                </h1>
                <p className="hero__subtitle">
                  Recruiter-ready QA work built for modern product teams, structured test cases, and clear bug reporting.
                </p>
                <div className="hero__actions">
                  <a href="#projects" className="button button--primary">View QA Work</a>
                  <a href="#contact" className="button button--secondary">Contact Me</a>
                </div>
              </motion.div>
            </div>
            <div className="hero__panel">
              <GlassCard className="hero-stat-card" delay={0.1}>
                <p className="hero-stat-label">Test Cases</p>
                <h3>30+</h3>
                <p>Reusable regression coverage for product releases.</p>
              </GlassCard>
              <GlassCard className="hero-stat-card" delay={0.15}>
                <p className="hero-stat-label">Bugs Triaged</p>
                <h3>45+</h3>
                <p>Critical defects discovered with clear reproduction steps.</p>
              </GlassCard>
              <GlassCard className="hero-stat-card" delay={0.2}>
                <p className="hero-stat-label">Automation Scripts</p>
                <h3>12</h3>
                <p>Selenium, Cypress, and API validation workflow examples.</p>
              </GlassCard>
            </div>
          </div>
        </section>

        <section className="page-section about-section" id="about">
          <div className="section-header">
            <div>
              <p className="section-label">About</p>
              <h2>QA-focused, recruiter-ready testing expertise.</h2>
            </div>
            <p className="section-copy">
              I am a QA Tester focused on delivering quality through risk-based test design, automation support, and actionable defect reporting. My work combines manual and automation QA, API testing, and Agile collaboration to help product teams ship dependable software.
            </p>
          </div>
          <div className="section-grid-2">
            <GlassCard className="about-highlight" delay={0.1}>
              <h3>Why it matters</h3>
              <p>
                Recruiters look for candidates who can reduce release risk with practical test coverage, strong communication, and consistent QA artifacts.
              </p>
              <ul>
                <li>Structured test plans and regression-ready cases</li>
                <li>Clear bug lifecycle updates and JIRA tracking</li>
                <li>Collaboration inside Agile/Scrum teams</li>
              </ul>
            </GlassCard>
            <GlassCard className="about-quickstats" delay={0.15}>
              <div className="stats-grid">
                <div>
                  <h3>Automation</h3>
                  <p>Selenium, Cypress, Playwright</p>
                </div>
                <div>
                  <h3>API Testing</h3>
                  <p>Postman, REST Assured, contract checks</p>
                </div>
                <div>
                  <h3>CI/CD</h3>
                  <p>GitHub Actions, Jenkins pipelines</p>
                </div>
                <div>
                  <h3>Performance</h3>
                  <p>JMeter basics, load sampling</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        <section className="page-section skills-section" id="skills">
          <div className="section-header">
            <div>
              <p className="section-label">Skills</p>
              <h2>Core QA strengths recruiters trust.</h2>
            </div>
          </div>
          <div className="section-grid">
            {skillGroups.map((skill) => (
              <GlassCard key={skill.title} className="skill-card" delay={0.1}>
                <div className="card-title">
                  <Zap size={24} />
                  <h3>{skill.title}</h3>
                </div>
                <p>{skill.description}</p>
                <div className="tag-list">
                  {skill.tags.map((tag) => (
                    <span key={tag} className="tool-pill">{tag}</span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="page-section tools-section" id="tools">
          <div className="section-header">
            <div>
              <p className="section-label">Tools & Technologies</p>
              <h2>Modern QA toolchain for quality delivery.</h2>
            </div>
            <p className="section-copy">
              I work with automation frameworks, API tools, defect tracking, and CI/CD systems that hiring managers expect for production QA workflows.
            </p>
          </div>
          <div className="tools-grid">
            {tools.map((tool) => (
              <div key={tool} className="tool-pill tool-pill-solid">{tool}</div>
            ))}
          </div>
        </section>

        <section className="page-section projects-section" id="projects">
          <div className="section-header">
            <div>
              <p className="section-label">Projects</p>
              <h2>Real QA projects with business impact.</h2>
            </div>
          </div>
          <div className="section-grid">
            {projects.map((project) => (
              <GlassCard key={project.title} className="project-card" delay={0.1}>
                <div className="card-title">
                  <Database size={24} />
                  <h3>{project.title}</h3>
                </div>
                <p>{project.summary}</p>
                <p className="project-focus">{project.focus}</p>
                <div className="tag-list">
                  {project.tools.map((tool) => (
                    <span key={tool} className="tool-pill">{tool}</span>
                  ))}
                </div>
                <p className="project-result">{project.result}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <FeaturesSection />

        <section className="page-section artifacts-section" id="artifacts">
          <div className="section-header">
            <div>
              <p className="section-label">QA Artifacts Showcase</p>
              <h2>Sample test cases, bug reports, API validation, and automation.</h2>
            </div>
          </div>
          <div className="artifacts-grid">
            {artifacts.map((artifact) => {
              const Icon = artifact.icon;
              return (
                <GlassCard key={artifact.title} className="artifact-card" delay={0.1}>
                  <Icon size={24} className="accent-icon" />
                  <h3>{artifact.title}</h3>
                  <p>{artifact.description}</p>
                </GlassCard>
              );
            })}
          </div>
        </section>

        <GlassSection />

        <section className="page-section testcases-section" id="testcases">
          <div className="section-header">
            <div>
              <p className="section-label">Test Cases</p>
              <h2>Structured test case examples.</h2>
            </div>
          </div>
          <div className="section-grid">
            {testCases.map((testCase) => (
              <GlassCard key={testCase.id} className="report-card" delay={0.1}>
                <div className="report-header">
                  <ClipboardCheck size={22} />
                  <h3>{testCase.id}</h3>
                </div>
                <h4>{testCase.title}</h4>
                <p className="report-label">Objective</p>
                <p>{testCase.objective}</p>
                <p className="report-label">Steps</p>
                <ol>
                  {testCase.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
                <p className="report-label">Expected result</p>
                <p>{testCase.expected}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="page-section bugs-section" id="bugs">
          <div className="section-header">
            <div>
              <p className="section-label">Bug Reports</p>
              <h2>Actionable defect documentation.</h2>
            </div>
          </div>
          <div className="section-grid">
            {bugReports.map((bug) => (
              <GlassCard key={bug.id} className="report-card" delay={0.1}>
                <div className="report-header">
                  <Bug size={22} />
                  <h3>{bug.id}</h3>
                </div>
                <h4>{bug.title}</h4>
                <div className="report-metadata">
                  <span>Severity: {bug.severity}</span>
                  <span>Priority: {bug.priority}</span>
                </div>
                <p className="report-label">Steps to reproduce</p>
                <ol>
                  {bug.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
                <p className="report-label">Actual</p>
                <p>{bug.actual}</p>
                <p className="report-label">Expected</p>
                <p>{bug.expected}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="page-section certifications-section" id="certifications">
          <div className="section-header">
            <div>
              <p className="section-label">Certifications</p>
              <h2>Credentialed QA training and recognition.</h2>
            </div>
          </div>
          <div className="badge-list">
            {certifications.map((cert) => (
              <span key={cert} className="badge-pill">{cert}</span>
            ))}
          </div>
        </section>

        <section className="page-section experience-section" id="experience">
          <div className="section-header">
            <div>
              <p className="section-label">Experience</p>
              <h2>QA roles with measurable quality outcomes.</h2>
            </div>
          </div>
          <div className="timeline-grid">
            {experienceItems.map((item) => (
              <GlassCard key={item.title} className="timeline-card" delay={0.1}>
                <div className="card-title">
                  <Briefcase size={24} />
                  <div>
                    <h3>{item.title}</h3>
                    <p className="timeline-date">{item.company} · {item.date}</p>
                  </div>
                </div>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="page-section achievements-section" id="achievements">
          <div className="section-header">
            <div>
              <p className="section-label">Achievements</p>
              <h2>Metrics that show QA impact.</h2>
            </div>
          </div>
          <div className="stats-grid stretch-grid">
            {achievements.map((item) => (
              <GlassCard key={item.label} className="stats-card" delay={0.1}>
                <div className="stats-value">{item.metric}</div>
                <p>{item.label}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <TestimonialsSection />

        <section className="page-section contact-section" id="contact">
          <div className="contact-panel glass-container">
            <div>
              <p className="section-label">Contact</p>
              <h2>Let’s connect on QA opportunities.</h2>
              <p className="section-copy">
                Open to QA tester roles in SaaS, fintech, and product teams. Reach out for test artifact reviews, automation support, or sprint QA collaboration.
              </p>
            </div>
            <div className="contact-links">
              <a href="mailto:hello@example.com" className="contact-pill">
                <Mail size={18} /> hello@example.com
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="contact-pill">
                <ExternalLink size={18} /> LinkedIn
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="contact-pill">
                <GitBranch size={18} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        © 2026 QA Portfolio. Built for recruiter-ready QA visibility.
      </footer>
    </div>
  );
};

export default App;
