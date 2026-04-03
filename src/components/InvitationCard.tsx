import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Shirt, Map as MapIcon } from 'lucide-react';
import confetti from 'canvas-confetti';

export const InvitationCard = ({ name }: { name: string }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D6B97B', '#06281E', '#F7F3EB']
    });

    const targetDate = new Date('2026-04-09T12:00:00');

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="max-w-lg mx-auto glass-card rounded-[2rem] p-8 md:p-12 border-2 border-gold-accent/40 relative overflow-hidden"
    >
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-gold-accent rounded-tl-[2rem]" />
      <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-gold-accent rounded-tr-[2rem]" />
      <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-gold-accent rounded-bl-[2rem]" />
      <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-gold-accent rounded-br-[2rem]" />

      <div className="text-center space-y-8">
        <div className="space-y-2">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="gold-text uppercase tracking-[0.3em] text-sm font-medium"
          >
            You are invited
          </motion.p>
          <h1 className="serif-heading text-5xl md:text-6xl text-luxury-white">
            {name ? `Dear ${name}` : 'Exclusive Invite'}
          </h1>
          <p className="text-luxury-white/60 italic text-lg">Join us for a celebration of life and luxury</p>
        </div>

        <div className="grid grid-cols-2 gap-6 py-8 border-y border-gold-accent/20">
          <div className="flex flex-col items-center gap-2">
            <Calendar className="gold-text w-6 h-6" />
            <span className="font-medium">9 April 2026</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Clock className="gold-text w-6 h-6" />
            <span className="font-medium">12:00 PM</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <MapPin className="gold-text w-6 h-6" />
            <span className="font-medium">Jabal Amman</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Shirt className="gold-text w-6 h-6" />
            <span className="font-medium italic">Dress Code: Free</span>
          </div>
        </div>

        <div className="space-y-4">
          <p className="gold-text uppercase tracking-widest text-xs font-bold">Countdown to Magic</p>
          <div className="flex justify-center gap-4">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hrs', value: timeLeft.hours },
              { label: 'Min', value: timeLeft.minutes },
              { label: 'Sec', value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center min-w-[60px]">
                <span className="text-3xl font-serif gold-text">{item.value.toString().padStart(2, '0')}</span>
                <span className="text-[10px] uppercase tracking-tighter opacity-50">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.a
          href="https://maps.google.com/?q=Jabal+Amman"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gold-accent text-emerald-deep font-bold rounded-full shadow-lg shadow-gold-accent/20 hover:bg-white transition-colors"
        >
          <MapIcon className="w-5 h-5" />
          Navigate to Location
        </motion.a>
      </div>
    </motion.div>
  );
};
