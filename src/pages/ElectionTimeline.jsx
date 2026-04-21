import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, AlertCircle } from 'lucide-react';

const timelineEvents = [
  {
    date: 'OCTOBER 7',
    title: 'Voter Registration Deadline',
    description: 'Final day to register to vote or update your registration information. Online applications close at 11:59 PM.',
    type: 'alert'
  },
  {
    date: 'OCTOBER 15',
    title: 'Early Voting Begins',
    description: 'In-person early voting centers open across the state. Check your local precinct for exact locations and hours.',
    type: 'normal'
  },
  {
    date: 'OCTOBER 29',
    title: 'Mail-in Ballot Request Deadline',
    description: 'Last day to request a mail-in absentee ballot. Allow 3-5 business days for delivery.',
    type: 'alert'
  },
  {
    date: 'NOVEMBER 5',
    title: 'ELECTION DAY',
    description: 'Polls open 7:00 AM - 8:00 PM. Mail-in ballots must be postmarked by today or dropped in an official drop box before 8:00 PM.',
    type: 'critical'
  },
  {
    date: 'NOVEMBER 15',
    title: 'Provisional Ballot Resolution',
    description: 'Deadline to provide missing identification or signature verification for provisional ballots.',
    type: 'normal'
  },
  {
    date: 'DECEMBER 1',
    title: 'Official Certification',
    description: 'State board of elections officially certifies the final vote count and declares the winners.',
    type: 'success'
  }
];

const getEventStyles = (type) => {
  switch(type) {
    case 'alert': return { color: 'var(--tron-alert)', glow: 'rgba(255, 77, 0, 0.5)' };
    case 'critical': return { color: '#ff0055', glow: 'rgba(255, 0, 85, 0.5)' };
    case 'success': return { color: '#00ff88', glow: 'rgba(0, 255, 136, 0.5)' };
    default: return { color: 'var(--tron-cyan)', glow: 'var(--tron-cyan-glow)' };
  }
};

const ElectionTimeline = () => {
  return (
    <div className="timeline-container">
      <header style={{ marginBottom: '2rem' }}>
        <h2 className="text-mono text-cyan glow-text" style={{ fontSize: '0.8rem', letterSpacing: '2px' }}>MODULE: TEMPORAL_TRACKING</h2>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginTop: '0.5rem' }}>Election Timeline</h1>
      </header>
      
      <div className="glass-panel" style={{ padding: '3rem', position: 'relative' }}>
        {/* Central Scanline Line */}
        <div style={{ position: 'absolute', left: '50px', top: '3rem', bottom: '3rem', width: '2px', background: 'var(--tron-cyan-dim)' }}>
          <div style={{ height: '30%', width: '100%', background: 'var(--tron-cyan)', boxShadow: '0 0 10px var(--tron-cyan)' }}></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {timelineEvents.map((item, index) => {
            const styles = getEventStyles(item.type);
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15, type: 'spring', stiffness: 100 }}
                style={{ display: 'flex', gap: '2rem', position: 'relative', marginLeft: '13px' }}
              >
                {/* Timeline node */}
                <div style={{ 
                  width: '20px', 
                  height: '20px', 
                  borderRadius: '50%', 
                  background: 'var(--tron-bg)',
                  border: `2px solid ${styles.color}`,
                  boxShadow: `0 0 15px ${styles.glow}`,
                  zIndex: 2,
                  marginTop: '0.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: styles.color }}></div>
                </div>

                {/* Content Box */}
                <div style={{ 
                  flexGrow: 1, 
                  background: 'rgba(0,0,0,0.4)', 
                  border: `1px solid ${styles.color}40`,
                  padding: '1.5rem',
                  borderRadius: '8px',
                  boxShadow: `inset 0 0 20px ${styles.glow}20`
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>{item.title}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: styles.color }}>
                      {item.type === 'alert' || item.type === 'critical' ? <AlertCircle size={16} /> : <Calendar size={16} />}
                      <span className="text-mono" style={{ fontSize: '0.9rem', fontWeight: 600 }}>{item.date}</span>
                    </div>
                  </div>
                  <p style={{ opacity: 0.8, lineHeight: '1.5', fontSize: '1rem' }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ElectionTimeline;
