// // components/MovieCard.tsx
// import React, { useState } from "react";
// import { Plus } from "lucide-react";

// interface Movie {
//   id: number;
//   title: string;
//   year: number;
//   poster: string;
//   trailer: string;
//   rating: number;
//   genres: string[];
//   description: string;
// }

// interface MovieCardProps {
//   movie: Movie;
//   onAddToList: (movie: Movie) => void;
// }

// const MovieCard: React.FC<MovieCardProps> = ({ movie, onAddToList }) => {
//   const [hovered, setHovered] = useState(false);
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <div
//         className="relative w-[180px] sm:w-[220px] lg:w-[250px] cursor-pointer group"
//         onMouseEnter={() => setHovered(true)}
//         onMouseLeave={() => setHovered(false)}
//         onClick={() => setOpen(true)}
//       >
//         {/* Rating badge */}
//         <div className="absolute top-2 left-2 bg-black/70 px-2 py-1 rounded-full text-xs font-bold text-white z-10">
//           {movie.rating}
//         </div>

//         {/* Poster / Trailer */}
//         <div className="rounded-xl overflow-hidden">
//           {!hovered ? (
//             <img
//               src={movie.poster}
//               alt={movie.title}
//               className="w-full h-[280px] object-cover transition-all duration-300 group-hover:scale-105"
//             />
//           ) : (
//             <video
//               src={movie.trailer}
//               autoPlay
//               muted
//               loop
//               className="w-full h-[280px] object-cover"
//             />
//           )}
//         </div>

//         {/* Title & Year */}
//         <div className="mt-2 text-white">
//           <h3 className="text-sm font-semibold truncate">{movie.title}</h3>
//           <p className="text-xs text-gray-400">{movie.year}</p>
//         </div>

//         {/* My List Button */}
//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             onAddToList(movie);
//           }}
//           className="absolute bottom-3 right-3 bg-black/70 rounded-full p-1 hover:bg-red-600 transition"
//         >
//           <Plus className="w-5 h-5 text-white" />
//         </button>
//       </div>

//       {/* Modal for description + trailer */}
//       {open && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
//           <div className="bg-gray-900 rounded-xl p-6 w-[90%] max-w-2xl relative">
//             <button
//               onClick={() => setOpen(false)}
//               className="absolute top-2 right-2 text-gray-400 hover:text-white"
//             >
//               ✕
//             </button>
//             <video
//               src={movie.trailer}
//               controls
//               autoPlay
//               className="w-full rounded-xl mb-4"
//             />
//             <h2 className="text-xl font-bold text-white mb-2">
//               {movie.title} ({movie.year})
//             </h2>
//             <p className="text-gray-300 text-sm">{movie.description}</p>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default MovieCard;
