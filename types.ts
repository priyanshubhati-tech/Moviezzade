
export interface Movie {
  id: string;
  title: string;
  hindiTitle?: string;
  year: number;
  genres: string[];
  posterUrl: string;
  trailerUrl: string;
  fullMovieUrl: string;
  description?: string;
}
