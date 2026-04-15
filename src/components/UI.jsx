import React, { useState } from 'react';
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

export const GlassButton = ({ children, primary = false, onClick, className = '' }) => (
  <motion.button
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    onClick={onClick}
    className={`glass-button ${primary ? 'glass-button--primary' : 'glass-button--secondary'} ${className}`}
    style={{
      padding: '12px 24px',
      borderRadius: '999px',
      border: '1px solid var(--glass-border)',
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

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Artifacts', href: '#artifacts' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="navbar"
    >
      <div className="navbar__brand">
        <span className="gradient-text">JP</span>
      </div>
      <nav className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="navbar__link">
            {item.label}
          </a>
        ))}
      </nav>
      <div className="navbar__actions">
        <GlassButton primary className="navbar__cta">Hire Me</GlassButton>
        <button
          className={`navbar__burger ${menuOpen ? 'is-active' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </motion.header>
  );
};