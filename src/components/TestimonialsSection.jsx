import React from 'react';
import { motion } from 'framer-motion';

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote:
        'Outstanding QA partner. Reduced our release defects by 40% and caught critical issues before they reached production.',
      author: 'Sarah Chen',
      role: 'Product Manager',
      initials: 'SC',
    },
    {
      quote:
        'Excellent automation coverage. The test scripts are maintainable, well-documented, and a joy to work with.',
      author: 'James Wilson',
      role: 'Engineering Lead',
      initials: 'JW',
    },
    {
      quote:
        'Professional bug reports with clear reproduction steps saved us countless debugging hours. Highly recommended.',
      author: 'Alex Kumar',
      role: 'Tech Lead, Fintech',
      initials: 'AK',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="page-section testimonials-section" id="testimonials">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="section-header"
      >
        <p className="section-label">Social Proof</p>
        <h2>Trusted by Product Teams</h2>
        <p className="section-copy">
          Testimonials from PMs, tech leads, and engineers I've worked with on QA initiatives.
        </p>
      </motion.div>

      <motion.div
        className="testimonials-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '28px',
        }}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div key={index} variants={cardVariants}>
            <motion.div
              className="testimonial-card"
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <p className="testimonial-quote">{testimonial.quote}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{testimonial.initials}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.author}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TestimonialsSection;
