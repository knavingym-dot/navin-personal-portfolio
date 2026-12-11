/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutAndSkillsSection from './components/AboutAndSkillsSection';
import ProjectsSection from './components/ProjectsSection';
import CertificationsSection from './components/CertificationsSection';
import ExperienceEducationSection from './components/ExperienceEducationSection';
import ContactAndFooterSection from './components/ContactAndFooterSection';
import ResumeModal from './components/ResumeModal';
import PrintableResume from './components/PrintableResume';

const REVEAL_TRANSITION = {
  duration: 0.35,
  ease: [0.16, 1, 0.3, 1] as const,
};

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState('');
  const [inquiryTriggerCount, setInquiryTriggerCount] = useState(0);

  const handleRequestProjectInquiry = (projectTitle: string) => {
    setPrefilledSubject(`Inquiry: ${projectTitle}`);
    setInquiryTriggerCount((c) => c + 1);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900 print:hidden">
        <Navbar />

        <main id="main-content">
          <HeroSection onOpenResumeModal={() => setResumeModalOpen(true)} />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={REVEAL_TRANSITION}
          >
            <AboutAndSkillsSection />
          </motion.div>

          <div className="section-divider mx-auto max-w-6xl" />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={REVEAL_TRANSITION}
          >
            <ProjectsSection onRequestProjectInquiry={handleRequestProjectInquiry} />
          </motion.div>

          <div className="section-divider mx-auto max-w-6xl" />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={REVEAL_TRANSITION}
          >
            <CertificationsSection />
          </motion.div>

          <div className="section-divider mx-auto max-w-6xl" />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={REVEAL_TRANSITION}
          >
            <ExperienceEducationSection />
          </motion.div>

          <div className="section-divider mx-auto max-w-6xl" />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={REVEAL_TRANSITION}
          >
            <ContactAndFooterSection
              prefilledSubject={prefilledSubject}
              inquiryTriggerCount={inquiryTriggerCount}
            />
          </motion.div>
        </main>

        <ResumeModal
          open={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </div>

      <PrintableResume />
    </MotionConfig>
  );
}
