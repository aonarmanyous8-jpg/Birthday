import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Background } from './components/Background';
import { MemoryGame } from './components/MemoryGame';
import { CakeGame } from './components/CakeGame';
import { InvitationCard } from './components/InvitationCard';
import { Sparkles } from 'lucide-react';

type Stage = 'landing' | 'memory' | 'cake' | 'invitation';

export default function App() {
  const [stage, setStage] = useState<Stage>('landing');
  const [guestName, setGuestName] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    if (name) {
      setGuestName(name);
    }
  }, []);

  const renderStage = () => {
    switch (stage) {
      case 'landing':
        return (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="inline-block"
              >
                <Sparkles className="w-16 h-16 gold-text mx-auto" />
              </motion.div>
              <h1 className="serif-heading text-5xl md:text-7xl">
                {guestName ? `Hello, ${guestName}` : 'Welcome VIP'}
              </h1>
              <p className="text-xl text-luxury-white/80 max-w-md mx-auto">
                You've been selected for an exclusive experience. Unlock your invitation through the challenges.
              </p>
            </div>
            <button
              onClick={() => setStage('memory')}
              className="px-12 py-4 bg-gold-accent text-emerald-deep font-bold rounded-full text-lg hover:scale-110 transition-transform shadow-xl shadow-gold-accent/20"
            >
              Start the Challenge
            </button>
          </motion.div>
        );
      case 'memory':
        return (
          <motion.div
            key="memory"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
          >
            <MemoryGame onComplete={() => setStage('cake')} />
          </motion.div>
        );
      case 'cake':
        return (
          <motion.div
            key="cake"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -100 }}
          >
            <CakeGame onComplete={() => setStage('invitation')} />
          </motion.div>
        );
      case 'invitation':
        return (
          <motion.div
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <InvitationCard name={guestName} />
          </motion.div>
        );
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <Background />
      <AnimatePresence mode="wait">
        {renderStage()}
      </AnimatePresence>
    </main>
  );
}
