import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const CakeGame = ({ onComplete }: { onComplete: () => void }) => {
  const [taps, setTaps] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [isGameOver, setIsGameOver] = useState(false);
  const [cakes, setCakes] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsGameOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const cakeInterval = setInterval(() => {
      if (cakes.length < 3) {
        setCakes(prev => [...prev, {
          id: Date.now(),
          x: 10 + Math.random() * 80,
          y: 10 + Math.random() * 80
        }]);
      }
    }, 800);

    return () => {
      clearInterval(timer);
      clearInterval(cakeInterval);
    };
  }, [cakes.length]);

  const handleCakeClick = (id: number) => {
    setCakes(prev => prev.filter(c => c.id !== id));
    setTaps(prev => {
      const next = prev + 1;
      if (next >= 3) {
        setTimeout(onComplete, 500);
      }
      return next;
    });
  };

  if (isGameOver && taps < 3) {
    return (
      <div className="text-center space-y-6">
        <h2 className="serif-heading text-4xl">Too Slow!</h2>
        <button 
          onClick={() => window.location.reload()}
          className="px-8 py-3 bg-gold-accent text-emerald-deep font-bold rounded-full hover:scale-105 transition-transform"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[400px] max-w-md mx-auto overflow-hidden glass-card rounded-3xl p-8 text-center">
      <div className="relative z-10 space-y-2 pointer-events-none">
        <h2 className="serif-heading text-3xl gold-text">Cake Tapping</h2>
        <p className="text-luxury-white/70">Tap 3 cakes before time runs out!</p>
        <div className="flex justify-center gap-4 mt-4">
          <div className="text-xl font-mono gold-text">Time: {timeLeft}s</div>
          <div className="text-xl font-mono gold-text">Taps: {taps}/3</div>
        </div>
      </div>

      <AnimatePresence>
        {cakes.map((cake) => (
          <motion.button
            key={cake.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, y: [0, -20, 0] }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
            className="absolute text-6xl cursor-pointer select-none"
            style={{ left: `${cake.x}%`, top: `${cake.y}%` }}
            onClick={() => handleCakeClick(cake.id)}
          >
            🎂
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
};
