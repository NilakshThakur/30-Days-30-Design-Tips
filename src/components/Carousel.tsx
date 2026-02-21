import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselProps {
  images: string[];
  tipTitle?: string;
}

export default function Carousel({ images, tipTitle = 'Design tip' }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full aspect-[4/5] bg-white border-2 border-black retro-shadow overflow-hidden rounded-lg" role="region" aria-label={`Image carousel for ${tipTitle}`} aria-roledescription="carousel">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${tipTitle} — image ${currentIndex + 1} of ${images.length}`}
          className="w-full h-full object-cover"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <div className="absolute inset-0 flex items-center justify-between p-4 pointer-events-none">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="pointer-events-auto bg-white border-2 border-black p-2 rounded-full retro-shadow-sm hover:bg-gray-100 transition-colors cursor-pointer focus-ring active:translate-y-0.5"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="pointer-events-auto bg-white border-2 border-black p-2 rounded-full retro-shadow-sm hover:bg-gray-100 transition-colors cursor-pointer focus-ring active:translate-y-0.5"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2" role="tablist" aria-label="Slide indicators">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                role="tab"
                aria-selected={index === currentIndex}
                className={`w-3 h-3 rounded-full border border-black transition-colors cursor-pointer focus-ring ${index === currentIndex ? 'bg-black' : 'bg-white hover:bg-gray-200'
                  }`}
                aria-label={`Go to slide ${index + 1} of ${images.length}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
