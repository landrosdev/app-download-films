import { Search, Film, Menu, User } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onMenuClick: () => void;
  onDesktopMenuClick?: () => void;
}

export function Header({ searchQuery, onSearchChange, onMenuClick, onDesktopMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-zinc-300 hover:bg-zinc-800 hover:text-white"
            onClick={onMenuClick}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Desktop menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden md:flex text-zinc-300 hover:bg-zinc-800 hover:text-white"
            onClick={onDesktopMenuClick}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600">
              <Film className="h-6 w-6 text-white" />
            </div>
            <span className="hidden text-xl font-bold text-white sm:inline">
              CinéTéléchargement
            </span>
          </div>

          {/* Search bar */}
          <div className="relative flex-1 max-w-md min-w-[100px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <Input
              type="text"
              placeholder="Rechercher des films..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="border-zinc-800 bg-zinc-900 pl-10 text-white placeholder:text-zinc-500"
            />
          </div>

          {/* User profile */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:flex text-zinc-300 hover:bg-zinc-800 hover:text-white"
          >
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
