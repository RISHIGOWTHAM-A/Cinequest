import React, { useState } from 'react';
import type { Movie, OMDbSearchResponse } from '../assets/types';

const API_KEY = import.meta.env.VITE_API_KEY;
const API_URL = import.meta.env.VITE_API_URL;
const YT_API_KEY = import.meta.env.VITE_YT_API_KEY;

interface MovieDetails {
  Title: string;
  Year: string;
  Genre: string;
  Plot: string;
  Poster: string;
  Director: string;
  Actors: string;
  imdbRating: string;
}

const MovieSearch: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [selectedMovie, setSelectedMovie] = useState<MovieDetails | null>(null);
  const [trailerId, setTrailerId] = useState<string | null>(null);

  // 🔹 Fetch movies list
  const fetchMovies = async (searchTerm: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`);
      const data: OMDbSearchResponse = await res.json();
      if (data.Response === 'True') {
        setMovies(data.Search);
        setSelectedMovie(null);
        setTrailerId(null);
      } else {
        setError(data.Error || 'No movies found.');
        setMovies([]);
      }
    } catch {
      setError('Failed to fetch movies.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch movie details + YouTube trailer
  const fetchMovieDetails = async (imdbID: string) => {
    setLoading(true);
    try {
      // OMDb details
      const res = await fetch(`${API_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`);
      const data: MovieDetails = await res.json();
      setSelectedMovie(data);

      // YouTube trailer (only videoId, no thumbnails/snippets)
      const ytRes = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=id&q=${encodeURIComponent(
          data.Title + ' official trailer'
        )}&type=video&maxResults=1&key=${YT_API_KEY}`
      );
      const ytData = await ytRes.json();
      if (ytData.items && ytData.items.length > 0) {
        setTrailerId(ytData.items[0].id.videoId);
      } else {
        setTrailerId(null);
      }
    } catch {
      setError('Failed to fetch movie details.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim()) {
      fetchMovies(query.trim());
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/f562aaf4-5dbb-4603-a32b-6ef6c2230136/dh0w8qv-9d8ee6b2-b41a-4681-ab9b-8a227560dc75.jpg/v1/fill/w_1280,h_720,q_75,strp/the_netflix_login_background__canada__2024___by_logofeveryt_dh0w8qv-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6Ii9mL2Y1NjJhYWY0LTVkYmItNDYwMy1hMzJiLTZlZjZjMjIzMDEzNi9kaDB3OHF2LTlkOGVlNmIyLWI0MWEtNDY4MS1hYjliLThhMjI3NTYwZGM3NS5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.FScrpAAFnKqBVKwe2syeiOww6mfH6avq-DRHZ_uFVNw)`,
          filter: 'blur(3px)',
          transform: 'scale(1.1)',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      

      <div className="relative z-10 p-4">
        <h1 className="text-5xl font-bold text-center mb-6 text-red-500">Movie Search</h1>

        {/* Search */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a movie..."
            className="flex-grow px-4 py-2 border border-gray-300 rounded-l-md text-black 
                       focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-red-500 text-white rounded-r-md hover:bg-red-700"
          >
            Search
          </button>
        </form>

        {loading && <p className="text-center mt-6">Loading...</p>}
        {error && !loading && <p className="text-center text-red-500 mt-6">{error}</p>}

        {/* Movie Grid */}
        {!selectedMovie && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 max-w-6xl mx-auto">
            {movies.map((movie) => (
              <div
                key={movie.imdbID}
                className="bg-black/80 shadow-md rounded overflow-hidden hover:shadow-lg cursor-pointer"
                onClick={() => fetchMovieDetails(movie.imdbID)}
              >
                <img
                  src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                  alt={movie.Title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <h2 className="font-semibold text-white text-lg">{movie.Title}</h2>
                  <p className="text-gray-400">{movie.Year}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Movie Details */}
        {selectedMovie && (
          <div className="max-w-3xl mx-auto mt-8 bg-black/80 p-6 rounded-lg shadow-lg">
            <button
              onClick={() => {
                setSelectedMovie(null);
                setTrailerId(null);
              }}
              className="mb-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-700"
            >
              Back
            </button>
            <div className="flex flex-col md:flex-row gap-6">
              <img
                src={selectedMovie.Poster}
                alt={selectedMovie.Title}
                className="w-64 h-auto rounded"
              />
              <div>
                <h2 className="text-3xl font-bold mb-2">
                  {selectedMovie.Title} ({selectedMovie.Year})
                </h2>
                <p className="text-gray-300 mb-2"><strong>Genre:</strong> {selectedMovie.Genre}</p>
                <p className="text-gray-300 mb-2"><strong>Director:</strong> {selectedMovie.Director}</p>
                <p className="text-gray-300 mb-2"><strong>Actors:</strong> {selectedMovie.Actors}</p>
                <p className="text-gray-300 mb-2"><strong>IMDB Rating:</strong> ⭐ {selectedMovie.imdbRating}</p>
                <p className="text-gray-200 mt-4">{selectedMovie.Plot}</p>
              </div>
            </div>

            {/* Trailer */}
            {trailerId ? (
              <div className="mt-6 aspect-video">
                <iframe
                  className="w-full h-full rounded"
                  src={`https://www.youtube.com/embed/${trailerId}?autoplay=1&mute=1&controls=1`}
                  title="Movie Trailer"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <p className="mt-6 text-gray-400">No trailer found.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieSearch;

