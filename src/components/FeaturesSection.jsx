import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Target,
  Layers,
  BarChart3,
  Shield,
  Cpu,
} from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Zap,
      title: 'Fast Automation',
      description: 'Rapid test execution with optimized Selenium, Cypress, and Playwright scripts for quick feedback.',
      color: 'from-yellow-400 to-orange-400',
    },
    {
      icon: Target,
      title: 'Precision Testing',
      description: 'Targeted test case design focused on high-impact workflows and critical user paths.',
      color: 'from-red-400 to-pink-400',
    },
    {
      icon: Layers,
      title: 'Multi-Layer Coverage',
      description: 'UI, API, and backend validation across all layers of your applications.',
      color: 'from-purple-400 to-indigo-400',
    },
    {
      icon: BarChart3,
      title: 'Data-Driven Insights',
      description: 'Detailed QA reports and metrics to track defect trends and testing effectiveness.',
      color: 'from-green-400 to-emerald-400',
    },
    {
      icon: Shield,
      title: 'Risk Mitigation',
      description: 'Proactive bug discovery and comprehensive regression coverage before production.',
      color: 'from-blue-400 to-cyan-400',
    },
    {
      icon: Cpu,
      title: 'Smart Tooling',
      description: 'Modern QA stack including CI/CD integration, test orchestration, and automation frameworks.',
      color: 'from-violet-400 to-purple-400',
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
    hidden: { opacity: 0, y: 30 },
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
    <section className="page-section" id="features">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="section-header"
      >
        <p className="section-label">Capabilities</p>
        <h2>Premium QA Capabilities</h2>
        <p className="section-copy">
          Enterprise-grade testing solutions tailored for modern product teams and complex software delivery.
        </p>
      </motion.div>

      <motion.div
        className="section-grid"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div key={index} variants={cardVariants}>
              <motion.div
                className="skill-card"
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                <div style={{ marginBottom: '16px' }}>
                  <div className={`inline-flex w-14 h-14 rounded-xl items-center justify-center bg-gradient-to-br ${feature.color}`}>
                    <Icon size={28} color="white" strokeWidth={1.5} />
                  </div>
                </div>
                <h3 style={{ marginBottom: '14px', marginTop: '0' }}>{feature.title}</h3>
                <p style={{ margin: '0', lineHeight: '1.7', letterSpacing: '0.3px' }}>{feature.description}</p>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default FeaturesSection;
