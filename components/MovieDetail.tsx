import React from 'react';
import type { Movie } from '../types';
import { getYouTubeEmbedUrl } from '../utils/youtube';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

interface MovieDetailProps {
  movie: Movie;
}

const MovieDetail: React.FC<MovieDetailProps> = ({ movie }) => {
  const trailerEmbedUrl = getYouTubeEmbedUrl(movie.trailerUrl);
  const movieEmbedUrl = getYouTubeEmbedUrl(movie.fullMovieUrl);

  return (
    <div className="container mx-auto max-w-5xl">
      <a href="#" className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 mb-6 transition-colors">
        <ArrowLeftIcon className="h-5 w-5" />
        Back to Movie List
      </a>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-start">
        <div className="md:col-span-1">
          <img 
            src={movie.posterUrl} 
            alt={`${movie.title} poster`} 
            className="w-full rounded-lg shadow-lg shadow-black/50 aspect-[2/3] object-cover" 
          />
        </div>

        <div className="md:col-span-2">
          <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">{movie.title}</h1>
          {movie.hindiTitle && <h2 className="text-2xl text-gray-300 mt-1">{movie.hindiTitle}</h2>}
          <p className="text-gray-400 mt-2 text-lg">{movie.year}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {movie.genres.map(genre => (
              <span key={genre} className="bg-gray-800 border border-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full">{genre}</span>
            ))}
          </div>
          <p className="mt-6 text-gray-300 leading-relaxed">{movie.description}</p>
        </div>
      </div>

      <div className="mt-12 border-t border-gray-800 pt-8">
        {trailerEmbedUrl && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-amber-400 mb-4">Trailer</h3>
            <div className="aspect-w-16 aspect-h-9 bg-black rounded-lg overflow-hidden shadow-lg shadow-amber-500/10">
              <iframe
                src={trailerEmbedUrl}
                title={`${movie.title} Trailer`}
                frameBorder="0"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        )}

        {movieEmbedUrl && (
          <div>
            <h3 className="text-2xl font-bold text-amber-400 mb-4">Full Movie</h3>
             <div className="aspect-w-16 aspect-h-9 bg-black rounded-lg overflow-hidden shadow-lg shadow-amber-500/10">
              <iframe
                src={movieEmbedUrl}
                title={`${movie.title} Full Movie`}
                frameBorder="0"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetail;