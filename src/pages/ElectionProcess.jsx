import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Mail, CheckCircle, Shield, ArrowRight } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Voter Registration',
    icon: <UserPlus size={28} />,
    content: 'Verify your eligibility and submit your voter registration application before the state deadline. Requires valid state ID or social security number.',
    color: 'var(--tron-cyan)'
  },
  {
    id: 2,
    title: 'Ballot Casting',
    icon: <Mail size={28} />,
    content: 'Choose your voting method: Mail-in, Early Voting, or Election Day in-person. Review the issues and candidates beforehand to ensure an informed choice.',
    color: 'var(--tron-blue)'
  },
  {
    id: 3,
    title: 'Vote Tabulation',
    icon: <CheckCircle size={28} />,
    content: 'Election officials process and scan ballots using secure, air-gapped tabulation machines. Mail-in ballots undergo signature verification before counting.',
    color: 'var(--tron-alert)'
  },
  {
    id: 4,
    title: 'Certification',
    icon: <Shield size={28} />,
    content: 'Results are audited for accuracy. Local and state election boards officially certify the final vote counts, ensuring complete data integrity.',
    color: '#00ff88'
  }
];

const ElectionProcess = () => {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="process-container">
      <header style={{ marginBottom: '2rem' }}>
        <h2 className="text-mono text-cyan glow-text" style={{ fontSize: '0.8rem', letterSpacing: '2px' }}>MODULE: PROTOCOL_OVERVIEW</h2>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginTop: '0.5rem' }}>Election Process</h1>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 className="text-mono" style={{ fontSize: '1rem', letterSpacing: '1px', marginBottom: '2rem' }}>STEP_SEQUENCE</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {steps.map((step) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem',
                  background: activeStep === step.id ? 'var(--tron-cyan-dim)' : 'transparent',
                  border: `1px solid ${activeStep === step.id ? step.color : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: '8px',
                  color: '#fff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.3s ease',
                  boxShadow: activeStep === step.id ? `0 0 15px ${step.color}40` : 'none'
                }}
              >
                <div style={{ 
                  color: activeStep === step.id ? step.color : 'rgba(255,255,255,0.5)',
                  textShadow: activeStep === step.id ? `0 0 10px ${step.color}` : 'none'
                }}>
                  {step.icon}
                </div>
                <div style={{ flexGrow: 1 }}>
                  <span className="text-mono" style={{ fontSize: '0.7rem', color: activeStep === step.id ? step.color : 'rgba(255,255,255,0.5)', display: 'block', marginBottom: '0.2rem' }}>
                    PHASE 0{step.id}
                  </span>
                  <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{step.title}</span>
                </div>
                {activeStep === step.id && (
                  <ArrowRight size={20} color={step.color} />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '400px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div style={{ color: steps[activeStep - 1].color, marginBottom: '1.5rem', textShadow: `0 0 15px ${steps[activeStep - 1].color}` }}>
                {steps[activeStep - 1].icon}
              </div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
                {steps[activeStep - 1].title}
              </h2>
              <p style={{ fontSize: '1.2rem', lineHeight: '1.6', opacity: 0.9 }}>
                {steps[activeStep - 1].content}
              </p>
              
              <div style={{ marginTop: '3rem', padding: '1.5rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}>
                <span className="text-mono" style={{ fontSize: '0.8rem', color: steps[activeStep - 1].color, display: 'block', marginBottom: '0.5rem' }}>
                  // SYSTEM NOTE
                </span>
                <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>
                  Access additional resources or contact your local election official if discrepancies arise during Phase 0{activeStep}. Security protocols mandate strict compliance.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ElectionProcess;
