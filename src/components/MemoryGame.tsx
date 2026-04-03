import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const EMOJIS = ['🎂', '✨', '🎁'];
const CARDS = [...EMOJIS, ...EMOJIS];

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export const MemoryGame = ({ onComplete }: { onComplete: () => void }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    const shuffled = CARDS.sort(() => Math.random() - 0.5).map((emoji, index) => ({
      id: index,
      emoji,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(shuffled);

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

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [first, second] = flippedIndices;
      if (cards[first].emoji === cards[second].emoji) {
        setCards((prev) =>
          prev.map((card, i) =>
            i === first || i === second ? { ...card, isMatched: true } : card
          )
        );
        setFlippedIndices([]);
      } else {
        setTimeout(() => {
          setFlippedIndices([]);
        }, 1000);
      }
    }
  }, [flippedIndices, cards]);

  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.isMatched)) {
      setTimeout(onComplete, 1000);
    }
  }, [cards, onComplete]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length < 2 && !flippedIndices.includes(index) && !cards[index].isMatched) {
      setFlippedIndices((prev) => [...prev, index]);
    }
  };

  if (isGameOver && !cards.every(c => c.isMatched)) {
    return (
      <div className="text-center space-y-6">
        <h2 className="serif-heading text-4xl">Time's Up!</h2>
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
    <div className="space-y-8 text-center max-w-md mx-auto px-4">
      <div className="space-y-2">
        <h2 className="serif-heading text-3xl gold-text">Memory Match</h2>
        <p className="text-luxury-white/70">Find the pairs to unlock the next stage</p>
        <div className="text-2xl font-mono gold-text">00:{timeLeft.toString().padStart(2, '0')}</div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            className={`aspect-square glass-card rounded-xl cursor-pointer flex items-center justify-center text-4xl
              ${card.isMatched ? 'opacity-50 border-green-400' : ''}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCardClick(index)}
          >
            <AnimatePresence mode="wait">
              {(flippedIndices.includes(index) || card.isMatched) ? (
                <motion.span
                  key="emoji"
                  initial={{ rotateY: 90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                >
                  {card.emoji}
                </motion.span>
              ) : (
                <motion.div
                  key="back"
                  className="w-full h-full bg-gold-accent/10 rounded-xl"
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: -90, opacity: 0 }}
                />
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
