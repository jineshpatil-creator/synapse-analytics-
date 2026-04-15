import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Bug, CheckCircle2, Code } from 'lucide-react';

const GlassSection = () => {
  const cards = [
    {
      icon: FileText,
      title: 'Test Case Templates',
      description: 'Pre-built, reusable test cases for common scenarios. Accelerate your testing with proven templates.',
      color: 'from-blue-400 to-cyan-400',
    },
    {
      icon: Bug,
      title: 'Bug Report Samples',
      description: 'Well-documented bug reports with clear reproduction steps and expected vs actual results.',
      color: 'from-purple-400 to-pink-400',
    },
    {
      icon: CheckCircle2,
      title: 'API Validation Samples',
      description: 'Ready-to-use API test scripts with assertions, data validation, and performance checks.',
      color: 'from-green-400 to-emerald-400',
    },
    {
      icon: Code,
      title: 'Automation Snippets',
      description: 'Reusable code snippets for Selenium, Cypress, and Playwright. Copy and paste efficiency.',
      color: 'from-orange-400 to-amber-400',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="page-section glass-section-wrapper">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="glass-section-header"
      >
        <h2 className="glass-section-title">Premium Resources</h2>
        <p className="glass-section-subtitle">
          Access curated templates, samples, and snippets to elevate your QA process
        </p>
      </motion.div>

      <motion.div
        className="glass-cards-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div key={index} variants={cardVariants} className="glass-card-wrapper">
              <motion.div
                className="glass-premium-card"
                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                {/* Shine overlay */}
                <div className="glass-shine"></div>

                {/* Glow reflection */}
                <motion.div
                  className="glass-glow"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                ></motion.div>

                {/* Card content */}
                <div className="glass-card-icon">
                  <div className={`icon-gradient bg-gradient-to-br ${card.color}`}>
                    <Icon size={28} strokeWidth={1.5} />
                  </div>
                </div>

                <h3 className="glass-card-title">{card.title}</h3>
                <p className="glass-card-description">{card.description}</p>

                {/* Bottom accent line */}
                <div className="glass-card-accent"></div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default GlassSection;
