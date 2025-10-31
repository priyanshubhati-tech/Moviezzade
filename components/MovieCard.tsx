import React from 'react';
import type { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <a href={`#/movie/${movie.id}`} className="group relative block bg-gray-800 rounded-lg overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-amber-500/30">
      <img
        src={movie.posterUrl}
        alt={`${movie.title} poster`}
        className="w-full h-auto object-cover aspect-[2/3]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
      
      {/* Visible info on card - fades out on hover */}
      <div className="absolute bottom-0 left-0 p-3 w-full transition-opacity duration-300 group-hover:opacity-0">
        <h3 className="text-white text-md font-bold truncate">{movie.title}</h3>
        {movie.hindiTitle && <p className="text-gray-300 text-sm truncate">{movie.hindiTitle}</p>}
        <p className="text-gray-400 text-xs">{movie.year}</p>
      </div>
      
      {/* Overlay on hover - fades in */}
      <div className="absolute inset-0 bg-black/80 p-4 flex flex-col justify-end items-start opacity-0 group-hover:opacity-100 transition-opacity duration-300">
         <h3 className="text-amber-400 text-lg font-bold mb-1">{movie.title}</h3>
        <div className="flex flex-wrap justify-start gap-1 mb-2">
          {movie.genres.map((genre) => (
            <span key={genre} className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded-full">
              {genre}
            </span>
          ))}
        </div>
        <p className="text-gray-300 text-xs line-clamp-3">{movie.description}</p>
      </div>
    </a>
  );
};

export default MovieCard;