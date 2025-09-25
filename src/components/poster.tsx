// src/components/PosterCarousel.tsx
import React, { useState, useRef, useEffect } from 'react';

// Define the type for a single poster item
interface Poster {
  id: number;
  image: string;
}

// Example data with smaller movie poster image URLs
const posters: Poster[] = [
  { id: 1, image : 'src/assets/images/one.webp' }, // The Dark Knight
  { id: 2, image : 'src/assets/images/two.jpeg' }, // Interstellar
  { id: 3, image : 'src/assets/images/three.jpeg' }, // Parasite
  { id: 4, image : 'src/assets/images/five.jpeg' }, // Spirited Away
  { id: 5, image : 'src/assets/images/nine.webp' }, // The Shawshank Redemption
  { id: 6, image : 'src/assets/images/four.jpeg' }, // The Lord of the Rings: The Fellowship of the Ring
  { id: 7, image: 'src/assets/images/six.webp' }, // Inception
  { id: 8, image: 'src/assets/images/seven.webp' }, // Forrest Gump
];

const PosterCarousel: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState<{ x: number | null }>({ x: null });

  const handleMouseMove = (event: MouseEvent) => {
    if (containerRef.current) {
      const { left } = containerRef.current.getBoundingClientRect();
      const x = event.clientX - left;
      setMousePosition({ x });
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (container && mousePosition.x !== null) {
      const { scrollWidth, clientWidth } = container;
      const { width } = container.getBoundingClientRect();

      const scrollPercentage = mousePosition.x / width;
      const newScrollLeft = (scrollWidth - clientWidth) * scrollPercentage;
      
      // Use behavior: 'smooth' for a slightly smoother scroll animation,
      // though direct assignment is also fine for immediate response.
      container.scrollLeft = newScrollLeft;
    }
  }, [mousePosition]);

  return (
    <div className="relative ml-[220px] md:ml-[100px] lg:ml-[220px] overflow-hidden py-4">
      <div 
        ref={containerRef}
        className="flex space-x-3 p-4 overflow-x-hidden" // Reduced space-x to match smaller cards
      >
        {posters.map((poster) => (
          <div
            key={poster.id}
            // Reduced width and height here: w-40 h-60
            className="w-40 h-60 flex-shrink-0 rounded-lg overflow-hidden shadow-md transform transition-transform duration-300 hover:scale-105 cursor-pointer"
          >
            <img
              src={poster.image}
              alt={`Movie Poster ${poster.id}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PosterCarousel;