import React, { useState } from 'react';
import type { Movie } from '../types';
import { PlusIcon } from '../components/icons/PlusIcon';
import { EditIcon } from '../components/icons/EditIcon';
import { TrashIcon } from '../components/icons/TrashIcon';
import MovieForm from '../components/MovieForm';

interface AdminDashboardProps {
  movies: Movie[];
  onAdd: (movieData: Omit<Movie, 'id'>) => Promise<void>;
  onUpdate: (movieData: Movie) => Promise<void>;
  onDelete: (movieId: string) => Promise<void>;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ movies, onAdd, onUpdate, onDelete }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

  const handleOpenAddForm = () => {
    setEditingMovie(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (movie: Movie) => {
    setEditingMovie(movie);
    setIsFormOpen(true);
  };

  const handleDelete = (movieId: string) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      onDelete(movieId);
    }
  };

  const handleFormSubmit = async (movieData: Movie | Omit<Movie, 'id'>) => {
    if ('id' in movieData) {
      await onUpdate(movieData);
    } else {
      await onAdd(movieData);
    }
    setIsFormOpen(false);
    setEditingMovie(null);
  };

  return (
    <div className="container mx-auto max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-amber-400">Admin Dashboard</h1>
        <button
          onClick={handleOpenAddForm}
          className="flex items-center gap-2 bg-amber-500 text-black font-bold py-2 px-4 rounded-lg hover:bg-amber-400 transition-colors"
        >
          <PlusIcon className="h-5 w-5" />
          Add Movie
        </button>
      </div>

      <div className="bg-gray-900 rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-800">
              <tr>
                <th className="p-4 font-semibold">Poster</th>
                <th className="p-4 font-semibold">Title</th>
                <th className="p-4 font-semibold">Year</th>
                <th className="p-4 font-semibold">Genres</th>
                <th className="p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {movies.map((movie) => (
                <tr key={movie.id} className="hover:bg-gray-800/50">
                  <td className="p-4">
                    <img src={movie.posterUrl} alt={movie.title} className="h-16 w-12 object-cover rounded" />
                  </td>
                  <td className="p-4 font-medium text-white">{movie.title}</td>
                  <td className="p-4 text-gray-400">{movie.year}</td>
                  <td className="p-4 text-gray-400">{movie.genres.join(', ')}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <button onClick={() => handleOpenEditForm(movie)} className="text-gray-400 hover:text-amber-400" aria-label="Edit">
                        <EditIcon className="h-5 w-5" />
                      </button>
                      <button onClick={() => handleDelete(movie.id)} className="text-gray-400 hover:text-red-500" aria-label="Delete">
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {isFormOpen && (
        <MovieForm
          movie={editingMovie}
          onSubmit={handleFormSubmit}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
