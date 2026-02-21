import { Link } from 'react-router-dom';
import { tipsData } from '../data/tips';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { useReadStatus } from '../hooks/useReadStatus';

export default function Home() {
  const { isRead } = useReadStatus();

  // Days of the week headers
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8 text-center py-12">
        <h1 className="text-6xl md:text-9xl font-bold uppercase tracking-tighter text-[var(--color-retro-text)] mb-2 drop-shadow-sm">
          Design Tips
        </h1>
        <p className="text-xl md:text-2xl font-mono text-[var(--color-retro-secondary)]">
          30 Days of Creative Wisdom
        </p>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4" role="list" aria-label="30 days of design tips calendar">
        {/* Weekday Headers (Hidden on small screens, visible on lg) */}
        {weekDays.map((day) => (
          <div key={day} className="hidden lg:flex justify-center items-center py-2 font-mono font-bold uppercase text-[var(--color-retro-secondary)] border-b-2 border-[var(--color-retro-secondary)] mb-2" aria-hidden="true">
            {day}
          </div>
        ))}

        {tipsData.map((tip) => {
          const read = isRead(tip.day);
          return (
            <Link to={`/day/${tip.day}`} key={tip.day} className="h-full focus-ring rounded-sm" role="listitem" aria-label={`Day ${tip.day}: ${tip.title}${read ? ' — completed' : ''}`}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className={`h-full min-h-[180px] bg-white border-2 border-[var(--color-retro-text)] retro-shadow p-4 flex flex-col justify-between cursor-pointer transition-colors relative group
                  ${read ? 'bg-[#94D2BD]/20' : 'hover:bg-[#E9D8A6]/50'}
                `}
              >
                <div className="flex justify-between items-start">
                  <span className="text-4xl md:text-5xl font-bold font-display text-[var(--color-retro-text)]" aria-hidden="true">
                    {tip.day}
                  </span>
                  <div className="text-[var(--color-retro-primary)]" aria-hidden="true">
                    <Star
                      className={`w-6 h-6 ${read ? 'fill-current' : 'stroke-2'}`}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-bold font-display leading-tight line-clamp-3 group-hover:text-[var(--color-retro-rust)] transition-colors">
                    {tip.title}
                  </h3>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
