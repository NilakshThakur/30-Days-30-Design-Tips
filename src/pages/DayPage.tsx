import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { tipsData } from '../data/tips';
import Carousel from '../components/Carousel';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useReadStatus } from '../hooks/useReadStatus';

export default function DayPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { markAsRead, isRead } = useReadStatus();
  
  const day = parseInt(id || '1', 10);
  const tip = tipsData.find((t) => t.day === day);

  useEffect(() => {
    if (day) {
      markAsRead(day);
    }
  }, [day, markAsRead]);

  if (!tip) {
    return <div className="p-8">Tip not found</div>;
  }

  const prevDay = day > 1 ? day - 1 : null;
  const nextDay = day < 30 ? day + 1 : null;
  const isCompleted = isRead(day);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto flex flex-col min-h-[calc(100vh-200px)]">
      <div className="mb-6 flex items-center justify-between">
        <Link 
          to="/" 
          className="flex items-center gap-2 font-mono font-bold uppercase hover:text-[var(--color-retro-primary)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Calendar
        </Link>
        <div className="flex items-center gap-2">
          <span className="font-display text-2xl font-bold">Day {day}</span>
          {isCompleted && <CheckCircle className="w-6 h-6 text-[var(--color-retro-secondary)]" />}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
      >
        {/* Left Column: Carousel */}
        <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
          <Carousel images={tip.images} />
        </div>

        {/* Right Column: Content */}
        <div className="lg:col-span-7 flex flex-col h-full justify-between">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-display uppercase leading-none text-[var(--color-retro-text)]">
              {tip.title}
            </h1>
            
            <div className="prose prose-lg md:prose-xl max-w-none font-body text-[var(--color-retro-text)]/90 border-l-4 border-[var(--color-retro-accent)] pl-6 py-2">
              <p>{tip.description}</p>
            </div>
          </div>

          <div className="flex justify-between items-center mt-12 pt-8 border-t-2 border-[var(--color-retro-text)]/10">
            {prevDay ? (
              <button
                onClick={() => navigate(`/day/${prevDay}`)}
                className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[var(--color-retro-text)] hover:bg-[var(--color-retro-text)] hover:text-[var(--color-retro-bg)] transition-all font-bold font-mono uppercase text-sm"
              >
                <ArrowLeft className="w-4 h-4" /> Prev
              </button>
            ) : <div />}

            {nextDay ? (
              <button
                onClick={() => navigate(`/day/${nextDay}`)}
                className="flex items-center gap-2 bg-[var(--color-retro-primary)] text-white px-8 py-4 rounded-full retro-shadow hover:bg-[var(--color-retro-dark-red)] transition-all active:translate-y-1 active:shadow-none font-bold font-display uppercase tracking-wide text-lg"
              >
                Day {nextDay} <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <Link
                to="/"
                className="flex items-center gap-2 bg-[var(--color-retro-secondary)] text-white px-8 py-4 rounded-full retro-shadow hover:bg-[var(--color-retro-teal)] transition-all active:translate-y-1 active:shadow-none font-bold font-display uppercase tracking-wide text-lg"
              >
                Finish <CheckCircle className="w-5 h-5" />
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
