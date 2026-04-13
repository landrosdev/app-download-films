import { X, Download, Star, Clock, Calendar } from 'lucide-react';
import { Movie } from './MovieCard';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent } from './ui/dialog';

interface MovieDetailsModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  onDownload: (movie: Movie) => void;
}

export function MovieDetailsModal({ movie, isOpen, onClose, onDownload }: MovieDetailsModalProps) {
  if (!movie) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl w-[95vw] sm:w-[90vw] md:w-full max-h-[90vh] overflow-hidden border-zinc-800 bg-zinc-900 p-0 text-white flex flex-col">
        <div className="relative flex flex-col md:flex-row h-full overflow-y-auto md:overflow-hidden">
          {/* Header image */}
          <div className="relative h-64 shrink-0 md:h-[600px] md:w-[45%] lg:w-[40%] overflow-hidden bg-black">
            <img
              src={movie.imageUrl}
              alt={movie.title}
              className="h-full w-full object-cover md:object-center"
            />
            {/* Gradient pour mobile (bas en haut) et desktop (droite à gauche) */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-zinc-900/40 md:to-zinc-900" />
            
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-4 rounded-full bg-black/50 text-white hover:bg-black/70 md:hidden z-10"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 md:p-8 flex flex-col md:overflow-y-auto relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-4 hidden md:flex rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 z-10"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h2 className="text-2xl md:text-3xl">{movie.title}</h2>
                
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{movie.rating}/10</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-zinc-400">
                    <Calendar className="h-4 w-4" />
                    <span>{movie.year}</span>
                  </div>
                  
                  <Badge variant="secondary" className="bg-red-600">
                    {movie.quality}
                  </Badge>
                  
                  <Badge variant="outline" className="border-zinc-700 text-zinc-300">
                    {movie.genre}
                  </Badge>
                </div>

                <p className="mt-6 leading-relaxed text-zinc-300">
                  {movie.description}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                    <div className="text-sm text-zinc-400">Taille du fichier</div>
                    <div className="mt-1 text-lg font-medium">{movie.size}</div>
                  </div>
                  
                  <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                    <div className="text-sm text-zinc-400">Qualité</div>
                    <div className="mt-1 text-lg font-medium">{movie.quality}</div>
                  </div>
                </div>

                <div className="mt-6 md:mt-8 pt-4 border-t border-zinc-800/50">
                  <Button
                    className="w-full bg-red-600 hover:bg-red-700 sm:w-auto"
                    size="lg"
                    onClick={() => onDownload(movie)}
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Télécharger maintenant
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
