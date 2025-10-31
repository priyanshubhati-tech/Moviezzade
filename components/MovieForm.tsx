import React, { useState, useEffect } from 'react';
import type { Movie } from '../types';
import { XIcon } from './icons/XIcon';

interface MovieFormProps {
  movie: Movie | null;
  onSubmit: (movieData: Movie | Omit<Movie, 'id'>) => Promise<void>;
  onClose: () => void;
}

const MovieForm: React.FC<MovieFormProps> = ({ movie, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    hindiTitle: '',
    year: '',
    genres: '',
    posterUrl: '',
    trailerUrl: '',
    fullMovieUrl: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (movie) {
      setFormData({
        title: movie.title,
        hindiTitle: movie.hindiTitle || '',
        year: movie.year.toString(),
        genres: movie.genres.join(', '),
        posterUrl: movie.posterUrl,
        trailerUrl: movie.trailerUrl,
        fullMovieUrl: movie.fullMovieUrl,
        description: movie.description || '',
      });
    } else {
      // Reset form for adding new movie
      setFormData({
        title: '',
        hindiTitle: '',
        year: '',
        genres: '',
        posterUrl: '',
        trailerUrl: '',
        fullMovieUrl: '',
        description: '',
      });
    }
  }, [movie]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const movieData = {
      ...formData,
      year: parseInt(formData.year, 10),
      genres: formData.genres.split(',').map(g => g.trim()).filter(Boolean),
    };

    if (movie) {
      await onSubmit({ ...movieData, id: movie.id });
    } else {
      await onSubmit(movieData);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="relative w-full max-w-2xl bg-gray-900 rounded-lg shadow-2xl shadow-amber-500/20 p-8" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold text-amber-400 mb-6">{movie ? 'Edit Movie' : 'Add New Movie'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
            <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" required className="w-full bg-gray-800 rounded p-2 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            <input type="text" name="hindiTitle" value={formData.hindiTitle} onChange={handleChange} placeholder="Hindi Title (Optional)" className="w-full bg-gray-800 rounded p-2 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            <input type="number" name="year" value={formData.year} onChange={handleChange} placeholder="Year" required className="w-full bg-gray-800 rounded p-2 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            <input type="text" name="genres" value={formData.genres} onChange={handleChange} placeholder="Genres (comma-separated)" required className="w-full bg-gray-800 rounded p-2 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            <input type="url" name="posterUrl" value={formData.posterUrl} onChange={handleChange} placeholder="Poster URL" required className="w-full bg-gray-800 rounded p-2 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            <input type="url" name="trailerUrl" value={formData.trailerUrl} onChange={handleChange} placeholder="YouTube Trailer URL" required className="w-full bg-gray-800 rounded p-2 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            <input type="url" name="fullMovieUrl" value={formData.fullMovieUrl} onChange={handleChange} placeholder="YouTube Full Movie URL" required className="w-full bg-gray-800 rounded p-2 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" rows={4} className="w-full bg-gray-800 rounded p-2 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500"></textarea>
            <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={onClose} className="py-2 px-4 bg-gray-700 rounded text-white hover:bg-gray-600 transition-colors">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="py-2 px-4 bg-amber-500 rounded text-black font-bold hover:bg-amber-400 transition-colors disabled:bg-gray-500">
                    {isSubmitting ? 'Saving...' : 'Save Movie'}
                </button>
            </div>
        </form>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
            <XIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default MovieForm;
