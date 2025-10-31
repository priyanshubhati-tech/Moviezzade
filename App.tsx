import React, { useState, useEffect, useMemo } from 'react';
import type { Movie } from './types';
import { fetchMovies, addMovie, updateMovie, deleteMovie } from './services/movieService';
import Header from './components/Header';
import MovieList from './components/MovieList';
import MovieDetail from './components/MovieDetail';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';

type View = {
  page: 'login';
} | {
  page: 'list';
} | {
  page: 'detail';
  movieId: string;
} | {
  page: 'admin';
};

type User = {
  email: string;
  role: 'user' | 'admin';
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<View>({ page: 'login' });

  // Handle routing based on hash and auth state
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;

      if (!user) {
        setCurrentView({ page: 'login' });
        if (hash !== '#/login') {
          window.location.hash = '#/login';
        }
        return;
      }
      
      if (user.role === 'admin' && hash === '#/admin') {
        setCurrentView({ page: 'admin' });
        return;
      }

      const movieDetailMatch = hash.match(/^#\/movie\/([^/]+)$/);
      if (movieDetailMatch && movieDetailMatch[1]) {
        setCurrentView({ page: 'detail', movieId: movieDetailMatch[1] });
        window.scrollTo(0, 0);
      } else {
        setCurrentView({ page: 'list' });
        if (hash !== '' && hash !== '#/') {
          window.location.hash = '#/';
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [user]);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setIsLoading(true);
        const moviesData = await fetchMovies();
        setMovies(moviesData);
        setError(null);
      } catch (err) {
        setError('Failed to load movies. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadMovies();
  }, []);

  const handleLogin = (role: 'user' | 'admin', email: string) => {
    const loggedInUser = { email, role };
    setUser(loggedInUser);
    window.location.hash = role === 'admin' ? '#/admin' : '#/';
  };

  const handleLogout = () => {
    setUser(null);
    window.location.hash = '#/login';
  };
  
  const handleAddMovie = async (movieData: Omit<Movie, 'id'>) => {
    const newMovie = await addMovie(movieData);
    setMovies(prev => [...prev, newMovie]);
  };

  const handleUpdateMovie = async (movieData: Movie) => {
    const updated = await updateMovie(movieData);
    setMovies(prev => prev.map(m => m.id === updated.id ? updated : m));
  };

  const handleDeleteMovie = async (movieId: string) => {
    await deleteMovie(movieId);
    setMovies(prev => prev.filter(m => m.id !== movieId));
  };

  const filteredMovies = useMemo(() => {
    if (!searchQuery) return movies;
    const lowercasedQuery = searchQuery.toLowerCase();
    return movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(lowercasedQuery) ||
        (movie.hindiTitle && movie.hindiTitle.toLowerCase().includes(lowercasedQuery)) ||
        movie.genres.some((genre) => genre.toLowerCase().includes(lowercasedQuery))
    );
  }, [movies, searchQuery]);
  
  const selectedMovie = useMemo(() => {
    if (currentView.page === 'detail') {
      return movies.find(movie => movie.id === currentView.movieId);
    }
    return null;
  }, [movies, currentView]);

  if (currentView.page === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-black text-white antialiased flex flex-col">
      <Header
        user={user}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isSearchVisible={currentView.page === 'list'}
      />
      
      <main className="px-4 py-8 sm:px-6 lg:px-8 flex-grow">
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-500"></div>
          </div>
        ) : error ? (
            <div className="text-center text-red-400 text-xl">{error}</div>
        ) : (
          <>
            {currentView.page === 'list' && <MovieList movies={filteredMovies} />}
            {currentView.page === 'admin' && (
              <AdminDashboard 
                movies={movies}
                onAdd={handleAddMovie}
                onUpdate={handleUpdateMovie}
                onDelete={handleDeleteMovie}
              />
            )}
            {currentView.page === 'detail' && selectedMovie && <MovieDetail movie={selectedMovie} />}
            {currentView.page === 'detail' && !selectedMovie && !isLoading && (
               <div className="text-center py-20">
                <h2 className="text-2xl text-gray-400">Movie not found.</h2>
                <a href="#" className="text-amber-400 hover:underline mt-4 inline-block">Go back to the list</a>
              </div>
            )}
          </>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default App;