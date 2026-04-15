import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Code2, Database, Layout } from 'lucide-react';
import ThreeBackground from './components/ThreeBackground';
import { GlassCard, GlassButton, Navbar } from './components/UI';
import './styles/main.css';

const App = () => {
  return (
    <div className="portfolio-root">
      <ThreeBackground />
      <Navbar />

      <main style={{ padding: '0 var(--spacing-md)' }}>
        {/* HERO SECTION */}
        <section style={{ 
          height: '100vh', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: 'var(--max-width)',
          margin: '0 auto'
        }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="gradient-text">Future of Automation.</h1>
            <p style={{ maxWidth: '600px', margin: '20px auto', fontSize: '1.25rem' }}>
              Senior QA Automation Engineer & Data Analytics Specialist. 
              Bridging the gap between code quality and data-driven insights.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '32px' }}>
              <GlassButton primary>View Projects</GlassButton>
              <GlassButton>
                <Github size={18} /> GitHub
              </GlassButton>
            </div>
          </motion.div>
        </section>

        {/* WORK GRID */}
        <section id="work" style={{ maxWidth: 'var(--max-width)', margin: '0 auto 100px' }}>
          <h2 style={{ marginBottom: '40px' }} className="gradient-text">Selected Work</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
            gap: '24px' 
          }}>
            <GlassCard delay={0.1}>
              <Code2 className="accent-cyan" size={32} style={{ marginBottom: '20px', color: 'var(--accent-cyan)' }} />
              <h3>QA Architecture</h3>
              <p style={{ marginTop: '12px' }}>Enterprise-level Playwright framework with BDD/Cucumber integration and CI/CD pipelines.</p>
              <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                <span className="glass-tag">Playwright</span>
                <span className="glass-tag">Azure DevOps</span>
              </div>
            </GlassCard>

            <GlassCard delay={0.2}>
              <Database size={32} style={{ marginBottom: '20px', color: 'var(--accent-violet)' }} />
              <h3>Data Analytics</h3>
              <p style={{ marginTop: '12px' }}>Advanced Power BI dashboards and Synapse Analytics pipelines for real-time visibility.</p>
              <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                <span className="glass-tag">SQL</span>
                <span className="glass-tag">Power BI</span>
              </div>
            </GlassCard>

            <GlassCard delay={0.3}>
              <Layout size={32} style={{ marginBottom: '20px', color: 'white' }} />
              <h3>Custom Frameworks</h3>
              <p style={{ marginTop: '12px' }}>Internal tools built with React to streamline automation feedback loops.</p>
              <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                <span className="glass-tag">React</span>
                <span className="glass-tag">Vite</span>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" style={{ 
          maxWidth: '600px', 
          margin: '0 auto 150px',
          textAlign: 'center'
        }}>
          <GlassCard className="contact-card">
            <h2 className="gradient-text">Let's Collaborate</h2>
            <p style={{ margin: '20px 0' }}>Ready to elevate your QA or Analytics standards?</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
              <Mail size={24} style={{ cursor: 'pointer', color: 'white' }} />
              <Linkedin size={24} style={{ cursor: 'pointer', color: 'white' }} />
            </div>
            <div style={{ marginTop: '30px' }}>
              <GlassButton primary>Send Message</GlassButton>
            </div>
          </GlassCard>
        </section>
      </main>

      <footer style={{ 
        textAlign: 'center', 
        padding: '40px', 
        color: 'var(--text-secondary)',
        fontSize: '0.8rem'
      }}>
        © 2026 Jinesh Patil. Designed with Apple-level precision.
      </footer>
      
      <style>{`
        .nav-link { 
          transition: color 0.3s ease; 
        }
        .nav-link:hover { 
          color: var(--text-primary); 
        }
        .glass-tag {
          font-size: 0.7rem;
          padding: 4px 10px;
          border-radius: 20px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default App;
