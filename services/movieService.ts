import type { Movie } from '../types';

// This is a mock data source. In a real application, this would be a fetch call
// to your Firebase Firestore database.
const mockMovies: Movie[] = [
  {
    id: '1',
    title: '3 Idiots',
    hindiTitle: '३ इडियट्स',
    year: 2009,
    genres: ['Comedy', 'Drama'],
    posterUrl: 'https://picsum.photos/seed/3idiots/400/600',
    trailerUrl: 'https://www.youtube.com/watch?v=K0e-N_l_T-A',
    fullMovieUrl: 'https://www.youtube.com/watch?v=xvz3i_m3a-s', // Example full movie link
    description: 'Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend who inspired them to think differently, even as the rest of the world called them "idiots".',
  },
  {
    id: '2',
    title: 'Dangal',
    hindiTitle: 'दंगल',
    year: 2016,
    genres: ['Action', 'Biography', 'Drama'],
    posterUrl: 'https://picsum.photos/seed/dangal/400/600',
    trailerUrl: 'https://www.youtube.com/watch?v=x_7YlGv9u1g',
    fullMovieUrl: 'https://www.youtube.com/watch?v=G4_LhS_4s_s', // Example
    description: 'Former wrestler Mahavir Singh Phogat and his two wrestler daughters struggle towards glory at the Commonwealth Games in the face of societal oppression.',
  },
  {
    id: '3',
    title: 'Lagaan',
    hindiTitle: 'लगान',
    year: 2001,
    genres: ['Drama', 'Musical', 'Sport'],
    posterUrl: 'https://picsum.photos/seed/lagaan/400/600',
    trailerUrl: 'https://www.youtube.com/watch?v=oSIGQ0MHDsg',
    fullMovieUrl: 'https://www.youtube.com/watch?v=LqctI8m9f2I', // Example
    description: 'The people of a small village in Victorian India stake their future on a game of cricket against their ruthless British rulers.',
  },
  {
    id: '4',
    title: 'RRR',
    hindiTitle: 'आरआरआर',
    year: 2022,
    genres: ['Action', 'Drama'],
    posterUrl: 'https://picsum.photos/seed/rrr/400/600',
    trailerUrl: 'https://www.youtube.com/watch?v=GY4BgdUSpbE',
    fullMovieUrl: 'https://www.youtube.com/watch?v=CgmfyM-a-iI', // Example
    description: 'A fictitious story about two legendary revolutionaries and their journey away from home before they started fighting for their country in the 1920s.',
  },
    {
    id: '5',
    title: 'Sholay',
    hindiTitle: 'शोले',
    year: 1975,
    genres: ['Action', 'Adventure', 'Comedy'],
    posterUrl: 'https://picsum.photos/seed/sholay/400/600',
    trailerUrl: 'https://www.youtube.com/watch?v=84Y-w0K3d_g',
    fullMovieUrl: 'https://www.youtube.com/watch?v=hDAS-I3iOdc',
    description: 'After his family is murdered by a notorious and ruthless bandit, a former police officer enlists the services of two outlaws to capture the bandit.',
  },
  {
    id: '6',
    title: 'Gangs of Wasseypur',
    hindiTitle: 'गैंग्स ऑफ वासेपुर',
    year: 2012,
    genres: ['Action', 'Comedy', 'Crime'],
    posterUrl: 'https://picsum.photos/seed/wasseypur/400/600',
    trailerUrl: 'https://www.youtube.com/watch?v=j-AkWDkXcMY',
    fullMovieUrl: 'https://www.youtube.com/watch?v=S3nS_fL_dGY',
    description: 'A clash between Sultan and Shahid Khan leads to the expulsion of Khan from Wasseypur, and ignites a deadly blood feud spanning three generations.',
  },
   {
    id: '7',
    title: 'Zindagi Na Milegi Dobara',
    hindiTitle: 'जिंदगी ना मिलेगी दोबारा',
    year: 2011,
    genres: ['Comedy', 'Drama', 'Romance'],
    posterUrl: 'https://picsum.photos/seed/znmd/400/600',
    trailerUrl: 'https://www.youtube.com/watch?v=FJrpcDgC3zU',
    fullMovieUrl: 'https://www.youtube.com/watch?v=R-JCo0gwG6w',
    description: 'Three friends decide to turn their fantasy vacation into reality after one of them becomes engaged.',
  },
  {
    id: '8',
    title: 'Queen',
    hindiTitle: 'क्वीन',
    year: 2013,
    genres: ['Adventure', 'Comedy', 'Drama'],
    posterUrl: 'https://picsum.photos/seed/queen/400/600',
    trailerUrl: 'https://www.youtube.com/watch?v=KGC6vl3lzf0',
    fullMovieUrl: 'https://www.youtube.com/watch?v=4PkcfQtibmU',
    description: 'A Delhi girl from a traditional family sets out on a solo honeymoon after her marriage is canceled.',
  },
];

let moviesDB = [...mockMovies];

const simulateDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const fetchMovies = async (): Promise<Movie[]> => {
  await simulateDelay(1000);
  return [...moviesDB];
};

export const addMovie = async (movieData: Omit<Movie, 'id'>): Promise<Movie> => {
  await simulateDelay(500);
  const newMovie: Movie = {
    ...movieData,
    id: Date.now().toString(),
  };
  moviesDB.push(newMovie);
  return newMovie;
};

export const updateMovie = async (movieData: Movie): Promise<Movie> => {
  await simulateDelay(500);
  const index = moviesDB.findIndex(m => m.id === movieData.id);
  if (index !== -1) {
    moviesDB[index] = movieData;
    return movieData;
  }
  throw new Error("Movie not found");
};

export const deleteMovie = async (movieId: string): Promise<void> => {
  await simulateDelay(500);
  const initialLength = moviesDB.length;
  moviesDB = moviesDB.filter(m => m.id !== movieId);
  if (moviesDB.length === initialLength) {
    throw new Error("Movie not found");
  }
};