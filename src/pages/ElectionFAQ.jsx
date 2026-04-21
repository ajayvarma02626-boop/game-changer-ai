import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Database, Terminal } from 'lucide-react';

const faqs = [
  {
    id: 'Q1',
    question: 'How do I know my vote is secure and counted accurately?',
    answer: 'Voting systems undergo rigorous logic and accuracy testing before every election. Most jurisdictions use air-gapped systems (meaning they are never connected to the internet) to scan paper ballots. Post-election audits verify the machine counts against the paper trail.'
  },
  {
    id: 'Q2',
    question: 'What happens if I make a mistake on my mail-in ballot?',
    answer: 'If you make a mistake, do not cross it out. Contact your local election office immediately to request a replacement ballot, often referred to as "spoiling" your original ballot. If you bring it to a polling place, poll workers can cancel it and issue a new one.'
  },
  {
    id: 'Q3',
    question: 'Can I track my mail-in ballot?',
    answer: 'Yes! Most states offer secure online portals where you can track your ballot\'s status—similar to a package—showing when it was mailed to you, received back by election officials, and accepted for counting.'
  },
  {
    id: 'Q4',
    question: 'Why do results sometimes take days to finalize?',
    answer: 'Complete accuracy takes time. Election night results are always unofficial. Many states allow mail-in ballots postmarked by Election Day to arrive later, and military/overseas ballots require additional transit time. Provisional ballots also require careful verification before they are added to the count.'
  },
  {
    id: 'Q5',
    question: 'What is a provisional ballot?',
    answer: 'A provisional ballot is held aside securely if there is a question about your eligibility (e.g., your name is not on the roster, or you forgot your ID). Election officials will research your status post-election. If you are eligible, your vote will be counted.'
  }
];

const ElectionFAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggleOpen = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="faq-container">
      <header style={{ marginBottom: '2rem' }}>
        <h2 className="text-mono text-cyan glow-text" style={{ fontSize: '0.8rem', letterSpacing: '2px' }}>MODULE: KNOWLEDGE_BASE_QUERY</h2>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginTop: '0.5rem' }}>Information DB</h1>
      </header>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--tron-cyan-dim)', paddingBottom: '1rem' }}>
          <Database className="text-cyan" size={24} />
          <h3 className="text-mono" style={{ fontSize: '1.2rem', letterSpacing: '1px' }}>QUERY_RECORDS</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq) => (
            <div 
              key={faq.id} 
              style={{ 
                background: 'rgba(0,0,0,0.4)', 
                border: openId === faq.id ? '1px solid var(--tron-cyan)' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                overflow: 'hidden',
                transition: 'border 0.3s ease'
              }}
            >
              <button
                onClick={() => toggleOpen(faq.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1.5rem',
                  background: 'transparent',
                  border: 'none',
                  color: '#fff',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span className="text-mono" style={{ color: openId === faq.id ? 'var(--tron-cyan)' : 'inherit', fontSize: '0.9rem' }}>[{faq.id}]</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{faq.question}</span>
                </div>
                <motion.div
                  animate={{ rotate: openId === faq.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown color={openId === faq.id ? 'var(--tron-cyan)' : 'rgba(255,255,255,0.5)'} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div style={{ 
                      padding: '0 1.5rem 1.5rem 1.5rem',
                      display: 'flex',
                      gap: '1rem'
                    }}>
                      <Terminal size={18} color="var(--tron-cyan)" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                      <p style={{ lineHeight: '1.6', fontSize: '1.05rem', color: 'rgba(255,255,255,0.85)' }}>
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ElectionFAQ;
