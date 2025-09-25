import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Play, Plus } from "lucide-react";

interface Movie {
    title: string;
    genres: string[];
    year: number;
    poster: string;
    trailer: string;
    description?: string;
}

const movies: Movie[] = [
    {
        title: "The Edge of Tomorrow",
        genres: ["Action", "Thriller"],
        year: 2014,
        poster: "src/assets/images/21.webp",
        trailer: "src/assets/videos/eleven.mp4",
        description: "A soldier relives a battle against aliens over and over again.",
    },
    {
        title: "Benched",
        genres: ["Comedy"],
        year: 2018,
        poster: "src/assets/images/ten.webp",
        trailer: "src/assets/videos/twevle.mp4",
        description: "Two lawyers on opposite sides of a case bond over lunch breaks.",
    },
    {
        title: "Green Hell",
        genres: ["Romance", "Drama"],
        year: 2020,
        poster: "src/assets/images/11.webp",
        trailer: "src/assets/videos/thirteen.mp4",
        description: "A love story set in the Amazon jungle.",
    },
    {
        title: "Survival Spliton",
        genres: ["Comedy", "Drama"],
        year: 2021,
        poster: "src/assets/images/12.webp",
        trailer: "src/assets/videos/fourteen.mp4",
        description: "Roommates face challenges while living together.",
    },
    {
        title: "The Chebod",
        genres: ["Drama"],
        year: 2022,
        poster: "src/assets/images/22.webp",
        trailer: "src/assets/videos/fifteen.mp4",
        description: "A powerful drama about identity and belonging.",
    },
];

const MovieList: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [hovered, setHovered] = useState<number | null>(null);
    const [expanded, setExpanded] = useState<number | null>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollAmount =
                direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
        }
    };

    return (
        <div className="bg-black px-4 md:px-10 ">
            <h2 className="text-xl text-left mb-4 text-red-600 font-bold  md:text-left md:text-3xl lg:text-4xl lg:text-left xl:text-5xl">New Releases</h2>

            <div className="relative">
                {/* Left Button (outer of list) */}
                <button
                    onClick={() => scroll("left")}
                    className="hidden md:flex absolute -left-16 top-1/2 -translate-y-1/2 bg-gray-600 p-3 rounded-full text-white hover:bg-gray-700 transition z-20"
                >
                    <ChevronLeft size={24} />
                </button>

                {/* Movie Cards */}
                <div
                    ref={scrollRef}
                    className="flex gap-4 overflow-x-auto scroll-smooth"
                >
                    {movies.map((movie, idx) => (
                        <div
                            key={idx}
                            className={`relative flex-shrink-0 rounded-lg overflow-hidden transition-all duration-300 cursor-pointer 
                min-w-[200px] sm:min-w-[250px] md:min-w-[280px] lg:min-w-[300px] 
                ${hovered === idx ? "scale-105 -translate-y-2 shadow-2xl z-10" : "scale-100"}`}
                            onMouseEnter={() => setHovered(idx)}
                            onMouseLeave={() => setHovered(null)}
                            onClick={() => setExpanded(expanded === idx ? null : idx)}
                        >
                            {/* Poster / Trailer */}
                            {hovered === idx || expanded === idx ? (
                                movie.trailer.includes(".mp4") ? (
                                    // If it's a direct mp4 link
                                    <video
                                        src={movie.trailer}
                                        autoPlay
                                        muted
                                        loop
                                        className="w-full h-[160px] sm:h-[180px] md:h-[200px] object-cover"
                                    />
                                ) : (
                                    // If it's a YouTube/Vimeo link or ID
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
                                        className="w-full h-[160px] sm:h-[180px] md:h-[200px] object-cover"
                                        allow="autoplay; encrypted-media"
                                        allowFullScreen
                                    ></iframe>
                                )
                            ) : (
                                <img
                                    src={movie.poster}
                                    alt={movie.title}
                                    className="w-full h-[160px] sm:h-[180px] md:h-[200px] object-cover"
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
                                <div className="absolute top-0 left-0 w-full h-full bg-black/90 p-4 flex flex-col justify-between">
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

                {/* Right Button (outer of list) */}
                <button
                    onClick={() => scroll("right")}
                    className="hidden md:flex absolute -right-16 top-1/2 -translate-y-1/2 bg-gray-600 p-3 rounded-full text-white hover:bg-gray-700 transition z-20"
                >
                    <ChevronRight size={24} />
                </button>
            </div>
        </div>
    );
};

export default MovieList;
