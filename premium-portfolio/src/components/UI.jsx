import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ y: -5, scale: 1.01 }}
    className={`glass-container ${className}`}
    style={{ padding: 'var(--spacing-lg)' }}
  >
    {children}
  </motion.div>
);

export const GlassButton = ({ children, primary = false, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className="glass-button"
    style={{
      padding: '12px 24px',
      borderRadius: '12px',
      border: '1px solid var(--glass-border)',
      background: primary ? 'var(--accent-cyan)' : 'var(--glass-bg)',
      color: primary ? '#000' : 'var(--text-primary)',
      cursor: 'pointer',
      backdropFilter: 'blur(8px)',
      fontWeight: '600',
      transition: 'var(--transition-smooth)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px'
    }}
  >
    {children}
  </motion.button>
);

export const Navbar = () => (
  <motion.nav
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    style={{
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: 'max-content',
      zIndex: 1000,
    }}
  >
    <div className="glass-container" style={{
      padding: '8px 24px',
      borderRadius: '40px',
      display: 'flex',
      gap: '32px',
      alignItems: 'center'
    }}>
      <span style={{ fontWeight: 800, fontSize: '1.2rem' }} className="gradient-text">JP</span>
      <div style={{ display: 'flex', gap: '24px', fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
        <a href="#work" className="nav-link">Work</a>
        <a href="#about" className="nav-link">About</a>
        <a href="#contact" className="nav-link">Contact</a>
      </div>
      <GlassButton primary>Hire Me</GlassButton>
    </div>
  </motion.nav>
);
