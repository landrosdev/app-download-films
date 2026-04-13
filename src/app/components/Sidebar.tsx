import { Home, TrendingUp, Star, Clock, Film, X } from 'lucide-react';
import { Button } from './ui/button';

interface SidebarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  isOpen: boolean;
  onClose: () => void;
  isDesktopExpanded?: boolean;
}

const categories = [
  { id: 'all', label: 'Tous les films', icon: Home },
  { id: 'trending', label: 'Tendances', icon: TrendingUp },
  { id: 'popular', label: 'Populaires', icon: Star },
  { id: 'recent', label: 'Récents', icon: Clock },
];

const genres = [
  { id: 'action', label: 'Action' },
  { id: 'sci-fi', label: 'Science-Fiction' },
  { id: 'drama', label: 'Drame' },
  { id: 'comedy', label: 'Comédie' },
  { id: 'horror', label: 'Horreur' },
  { id: 'adventure', label: 'Aventure' },
  { id: 'romance', label: 'Romance' },
  { id: 'thriller', label: 'Thriller' },
];

export function Sidebar({ selectedCategory, onCategoryChange, isOpen, onClose, isDesktopExpanded }: SidebarProps) {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-[73px] z-50 h-[calc(100vh-73px)] border-r border-zinc-800 bg-zinc-950 transition-all duration-300 md:sticky md:top-[73px] md:h-[calc(100vh-73px)] md:translate-x-0 ${
          isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'
        } ${isDesktopExpanded !== false ? 'md:w-64' : 'md:w-[5rem]'}`}
      >
        <div className="flex h-full flex-col overflow-y-auto p-4">
          {/* Close button for mobile */}
          <div className="mb-4 flex items-center justify-between md:hidden">
            <span className="font-medium text-white">Menu</span>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Categories */}
          <div className="space-y-1">
            <h3 className={`mb-2 px-3 text-xs font-medium uppercase tracking-wider text-zinc-500 transition-opacity duration-300 ${isDesktopExpanded !== false ? 'opacity-100' : 'md:opacity-0 md:h-0 md:overflow-hidden'}`}>
              Catégories
            </h3>
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    onCategoryChange(category.id);
                    onClose();
                  }}
                  className={`flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                    isDesktopExpanded !== false ? 'gap-3' : 'md:justify-center gap-3'
                  } ${
                    selectedCategory === category.id
                      ? 'bg-red-600 text-white'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                  }`}
                  title={isDesktopExpanded === false ? category.label : undefined}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className={`${isDesktopExpanded !== false ? '' : 'md:hidden'} truncate`}>
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Genres */}
          <div className="mt-6 space-y-1">
            <h3 className={`mb-2 px-3 text-xs font-medium uppercase tracking-wider text-zinc-500 transition-opacity duration-300 ${isDesktopExpanded !== false ? 'opacity-100' : 'md:opacity-0 md:h-0 md:overflow-hidden'}`}>
              Genres
            </h3>
            {genres.map((genre) => (
              <button
                key={genre.id}
                onClick={() => {
                  onCategoryChange(genre.id);
                  onClose();
                }}
                className={`flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                  isDesktopExpanded !== false ? 'gap-3' : 'md:justify-center gap-3'
                } ${
                  selectedCategory === genre.id
                    ? 'bg-red-600 text-white'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                }`}
                title={isDesktopExpanded === false ? genre.label : undefined}
              >
                <Film className="h-5 w-5 shrink-0" />
                <span className={`${isDesktopExpanded !== false ? '' : 'md:hidden'} truncate`}>
                  {genre.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
