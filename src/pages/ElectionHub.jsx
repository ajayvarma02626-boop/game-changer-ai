import React from 'react';
import { Activity, ShieldCheck, FileText, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ElectionHub = () => {
  const stats = [
    { label: 'ELECTION STATUS', value: 'ACTIVE', color: 'var(--tron-cyan)' },
    { label: 'NETWORK SECURITY', value: 'SECURE', color: 'var(--tron-blue)' },
    { label: 'DATA INTEGRITY', value: '100%', color: 'var(--tron-cyan)' },
    { label: 'VOTER REGISTRATION', value: 'OPEN', color: 'var(--tron-alert)' },
  ];

  return (
    <div className="dashboard-container">
      <header style={{ marginBottom: '2rem' }}>
        <h2 className="text-mono text-cyan glow-text" style={{ fontSize: '0.8rem', letterSpacing: '2px' }}>TERMINAL: GAME_CHANGER_HUB_v1.0</h2>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginTop: '0.5rem' }}>Election Command Center</h1>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label} 
            className="glass-panel" 
            style={{ padding: '1.5rem' }}
          >
            <p className="text-mono" style={{ fontSize: '0.7rem', opacity: 0.6, marginBottom: '0.5rem' }}>{stat.label}</p>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: stat.color, textShadow: `0 0 10px ${stat.color}80` }}>{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-panel" style={{ padding: '2rem', minHeight: '300px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3 className="text-mono" style={{ fontSize: '1rem', letterSpacing: '1px' }}>SYSTEM_OVERVIEW</h3>
            <Activity className="text-cyan" size={20} />
          </div>
          <p style={{ lineHeight: '1.6', fontSize: '1.1rem', opacity: 0.9, marginBottom: '1rem' }}>
            Welcome to the Game Changer AI Election Assistant. This terminal provides secure, real-time guidance through the democratic process.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <ShieldCheck className="text-blue" size={24} style={{ color: 'var(--tron-blue)' }} />
              <span>Understand how elections are certified and counted securely.</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <CheckCircle className="text-cyan" size={24} style={{ color: 'var(--tron-cyan)' }} />
              <span>Follow step-by-step procedures to register and cast your ballot.</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <FileText className="text-alert" size={24} style={{ color: 'var(--tron-alert)' }} />
              <span>Stay updated on critical deadlines and dates via the Timeline.</span>
            </li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-panel" style={{ padding: '2rem' }}
        >
          <h3 className="text-mono" style={{ fontSize: '1rem', letterSpacing: '1px', marginBottom: '2rem' }}>DATA_STREAM</h3>
          <div style={{ spaceY: '1rem' }}>
            {[
              { id: 'REG', val: 85 },
              { id: 'AUTH', val: 100 },
              { id: 'SYNC', val: 92 }
            ].map((node, i) => (
              <div key={node.id} style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span className="text-mono" style={{ fontSize: '0.7rem' }}>NODE_{node.id}</span>
                  <span className="text-mono" style={{ fontSize: '0.7rem' }}>{node.val}%</span>
                </div>
                <div style={{ height: '4px', width: '100%', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                  <div style={{ height: '100%', width: `${node.val}%`, background: 'var(--tron-cyan)', boxShadow: '0 0 5px var(--tron-cyan)' }}></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 className="text-mono" style={{ fontSize: '1rem', letterSpacing: '1px' }}>SECURE_BALLOT_BOX</h3>
          </div>
          <div style={{ flexGrow: 1, position: 'relative', minHeight: '200px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--tron-cyan-dim)' }}>
            <img 
              src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=800&auto=format&fit=crop" 
              alt="Ballot Box" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, mixBlendMode: 'luminosity' }} 
            />
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, var(--tron-bg-panel), transparent)' }}></div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 className="text-mono" style={{ fontSize: '1rem', letterSpacing: '1px' }}>EVM_TERMINAL_INTERFACE</h3>
          </div>
          <div style={{ flexGrow: 1, position: 'relative', minHeight: '200px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--tron-cyan-dim)' }}>
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" 
              alt="EVM Machine Data Terminal" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, mixBlendMode: 'luminosity' }} 
            />
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, var(--tron-bg-panel), transparent)' }}></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ElectionHub;
