import React, { useState } from "react";
import { Play, Plus, X } from "lucide-react";

// Movie type
interface Movie {
  title: string;
  genres: string[];
  year: number;
  poster: string;
  trailer: string;
  description: string;
}

// Dummy 20 Movies
const movies: Movie[] = Array.from({ length: 20 }, (_, i) => ({
  title: `Movie ${i + 1}`,
  genres: i % 2 === 0 ? ["Drama"] : ["Action", "Adventure"],
  year: 2020 + (i % 5),
  poster: `src/assets/${18 + (i % 5)}.webp`, // example posters
  trailer: "src/assets/videos/ten.mp4", // replace with different videos if you have
  description: `This is the description for Movie ${i + 1}.`,
}));

const MoviePage: React.FC = () => {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
 

  return (
    <div className="bg-black min-h-screen text-white p-6">
      <h2 className="text-3xl font-bold mb-6 text-red-600">Movies for You</h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie, idx) => (
          <div
            key={idx}
            className={`relative rounded-lg overflow-hidden transition-all duration-300 cursor-pointer 
              ${hovered === idx ? "scale-105 -translate-y-2 shadow-2xl z-10" : "scale-100"}`}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setExpanded(expanded === idx ? null : idx)}
          >
            {/* Poster / Trailer */}
            {hovered === idx || expanded === idx ? (
              movie.trailer.includes(".mp4") ? (
                <video
                  src={movie.trailer}
                  autoPlay
                  muted
                  loop
                  className="w-full h-56 object-cover"
                />
              ) : (
                <iframe
                  src={
                    movie.trailer.includes("youtube.com") || movie.trailer.includes("youtu.be")
                      ? movie.trailer.includes("watch?v=")
                        ? movie.trailer.replace("watch?v=", "embed/")
                        : `https://www.youtube.com/embed/${movie.trailer}`
                      : movie.trailer.includes("vimeo.com")
                      ? movie.trailer.replace("vimeo.com", "player.vimeo.com/video")
                      : movie.trailer
                  }
                  title={movie.title}
                  className="w-full h-56 object-cover"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                ></iframe>
              )
            ) : (
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-56 object-cover"
              />
            )}

            {/* Overlay Info (hover only) */}
            {hovered === idx && expanded !== idx && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3">
                <h3 className="text-white font-semibold">{movie.title}</h3>
                <p className="text-gray-300 text-xs">{movie.year}</p>
              </div>
            )}

            {/* Expanded Netflix Preview */}
            {expanded === idx && (
              <div className="absolute inset-0 bg-black/90 p-4 flex flex-col justify-between">
                <button
                  onClick={() => setExpanded(null)}
                  className="absolute top-2 right-2 bg-black/60 p-2 rounded-full text-white hover:bg-black"
                >
                  <X size={20} />
                </button>
                <div className="flex-1 flex flex-col justify-end">
                  <h3 className="text-white font-bold text-lg">{movie.title}</h3>
                  <p className="text-gray-300 text-sm">{movie.description}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <button className="flex items-center gap-2 bg-white text-black px-4 py-1 rounded font-semibold hover:bg-gray-200">
                      <Play size={18} /> Play
                    </button>
                    <button className="flex items-center gap-2 bg-gray-700 text-white px-4 py-1 rounded hover:bg-gray-600">
                      <Plus size={18} /> My List
                    </button>
                  </div>
                  <p className="text-yellow-400 text-xs mt-2">
                    {movie.genres.join(", ")} • {movie.year}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoviePage;
