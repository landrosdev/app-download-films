import { Download, Star, Play, Info } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  genre: string;
  size: string;
  quality: string;
  imageUrl: string;
  description: string;
}

interface MovieCardProps {
  movie: Movie;
  onDownload: (movie: Movie) => void;
  onViewDetails: (movie: Movie) => void;
}

export function MovieCard({ movie, onDownload, onViewDetails }: MovieCardProps) {
  return (
    <div className="group relative overflow-hidden flex flex-col h-full rounded-lg bg-zinc-900 transition-all hover:scale-105 hover:shadow-xl">
      <div className="relative aspect-[2/3] overflow-hidden shrink-0">
        <img
          src={movie.imageUrl}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        {/* Quick actions overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full"
            onClick={() => onViewDetails(movie)}
          >
            <Play className="h-5 w-5" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full"
            onClick={() => onViewDetails(movie)}
          >
            <Info className="h-5 w-5" />
          </Button>
        </div>

        {/* Quality badge */}
        <div className="absolute right-2 top-2">
          <Badge variant="secondary" className="bg-red-600 text-white">
            {movie.quality}
          </Badge>
        </div>

        {/* Rating */}
        <div className="absolute left-2 top-2 flex items-center gap-1 rounded bg-black/70 px-2 py-1">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-white">{movie.rating}</span>
        </div>
      </div>

      {/* Movie info */}
      <div className="flex flex-col flex-1 p-3">
        <div>
          <h3 className="truncate font-medium text-white">{movie.title}</h3>
          <div className="mt-1 flex items-center justify-between text-sm text-zinc-400">
            <span>{movie.year}</span>
            <span>{movie.size}</span>
          </div>
          <div className="mt-1 text-xs text-zinc-500">{movie.genre}</div>
        </div>
        
        <div className="mt-auto pt-3">
          <Button
            className="w-full bg-red-600 hover:bg-red-700"
            size="sm"
            onClick={() => onDownload(movie)}
          >
            <Download className="mr-2 h-4 w-4" />
            Télécharger
          </Button>
        </div>
      </div>
    </div>
  );
}
