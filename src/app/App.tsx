import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MovieCard, Movie } from './components/MovieCard';
import { MovieDetailsModal } from './components/MovieDetailsModal';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';

// Mock movie data
const movies: Movie[] = [
  {
    id: 1,
    title: 'Mission Extrême',
    year: 2025,
    rating: 8.5,
    genre: 'Action',
    size: '2.1 GB',
    quality: '4K',
    imageUrl: 'https://images.unsplash.com/photo-1765510296004-614b6cc204da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NzYwMDMyODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Un agent secret doit sauver le monde d\'une menace imminente dans cette aventure explosive remplie d\'action et de suspense.',
  },
  {
    id: 2,
    title: 'Galaxie Infinie',
    year: 2026,
    rating: 9.2,
    genre: 'Science-Fiction',
    size: '3.5 GB',
    quality: '4K',
    imageUrl: 'https://images.unsplash.com/photo-1751823886813-0cfc86cb9478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwZmljdGlvbiUyMGNpbmVtYXxlbnwxfHx8fDE3NzYwMTY1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'L\'humanité explore les confins de l\'univers et découvre des civilisations extraterrestres fascinantes dans cette épopée spatiale.',
  },
  {
    id: 3,
    title: 'Ombres du Passé',
    year: 2024,
    rating: 8.0,
    genre: 'Drame',
    size: '1.8 GB',
    quality: 'HD',
    imageUrl: 'https://images.unsplash.com/photo-1774016591243-81779126a186?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMGZpbG0lMjBub2lyfGVufDF8fHx8MTc3NjAxNjU4MHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Une histoire poignante qui explore les relations humaines et les secrets enfouis qui refont surface après des années.',
  },
  {
    id: 4,
    title: 'Rires à Gogo',
    year: 2025,
    rating: 7.5,
    genre: 'Comédie',
    size: '1.5 GB',
    quality: 'HD',
    imageUrl: 'https://images.unsplash.com/photo-1762421028563-d001864e41c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjB0aGVhdHJlJTIwc3RhZ2V8ZW58MXx8fHwxNzc2MDE2NTgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Une comédie hilarante qui suit les mésaventures d\'un groupe d\'amis dans des situations absurdes et improbables.',
  },
  {
    id: 5,
    title: 'La Nuit Éternelle',
    year: 2025,
    rating: 7.8,
    genre: 'Horreur',
    size: '2.0 GB',
    quality: '4K',
    imageUrl: 'https://images.unsplash.com/photo-1662937599687-2db5ce600f56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Jyb3IlMjBkYXJrJTIwY2luZW1hfGVufDF8fHx8MTc3NjAxNjU4MXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Un film d\'horreur terrifiant où une famille doit survivre à une nuit de cauchemar dans une maison hantée.',
  },
  {
    id: 6,
    title: 'Terres Inexplorées',
    year: 2026,
    rating: 8.8,
    genre: 'Aventure',
    size: '2.8 GB',
    quality: '4K',
    imageUrl: 'https://images.unsplash.com/photo-1546019170-9ef5393e8db0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBsYW5kc2NhcGUlMjBlcGljfGVufDF8fHx8MTc3NjAxNjU4MXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Un explorateur intrépide part à la découverte de territoires inconnus et vit des aventures extraordinaires.',
  },
  {
    id: 7,
    title: 'Cœurs Enlacés',
    year: 2025,
    rating: 7.2,
    genre: 'Romance',
    size: '1.6 GB',
    quality: 'HD',
    imageUrl: 'https://images.unsplash.com/photo-1658851866325-49fb8b7fbcb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHN1bnNldCUyMGNvdXBsZXxlbnwxfHx8fDE3NzYwMDMyNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Une romance touchante qui raconte l\'histoire d\'amour impossible entre deux personnes de mondes différents.',
  },
  {
    id: 8,
    title: 'Complot Silencieux',
    year: 2024,
    rating: 8.3,
    genre: 'Thriller',
    size: '2.2 GB',
    quality: '4K',
    imageUrl: 'https://images.unsplash.com/photo-1563905463861-7d77975b3a44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpbGxlciUyMHN1c3BlbnNlJTIwZGFya3xlbnwxfHx8fDE3NzYwMTY1ODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Un thriller haletant où un détective doit déjouer un complot dangereux avant qu\'il ne soit trop tard.',
  },
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktopExpanded, setIsDesktopExpanded] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleDownload = (movie: Movie) => {
    toast.success(`Téléchargement de "${movie.title}" commencé !`, {
      description: `Qualité: ${movie.quality} • Taille: ${movie.size}`,
    });
  };

  const handleViewDetails = (movie: Movie) => {
    setSelectedMovie(movie);
    setModalOpen(true);
  };

  // Filter movies based on search and category
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' ||
      selectedCategory === 'trending' ||
      selectedCategory === 'popular' ||
      selectedCategory === 'recent' ||
      movie.genre.toLowerCase() === selectedCategory.toLowerCase() ||
      (selectedCategory === 'sci-fi' && movie.genre.toLowerCase() === 'science-fiction');
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-black">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onMenuClick={() => setSidebarOpen(true)}
        onDesktopMenuClick={() => setIsDesktopExpanded(!isDesktopExpanded)}
      />

      <div className="flex">
        <Sidebar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          isDesktopExpanded={isDesktopExpanded}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl w-full">
            {/* Category title */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-white sm:text-3xl">
                {selectedCategory === 'all' && 'Tous les films'}
                {selectedCategory === 'trending' && 'Films tendances'}
                {selectedCategory === 'popular' && 'Films populaires'}
                {selectedCategory === 'recent' && 'Films récents'}
                {selectedCategory === 'action' && 'Films d\'action'}
                {selectedCategory === 'sci-fi' && 'Science-Fiction'}
                {selectedCategory === 'drama' && 'Drames'}
                {selectedCategory === 'comedy' && 'Comédies'}
                {selectedCategory === 'horror' && 'Films d\'horreur'}
                {selectedCategory === 'adventure' && 'Films d\'aventure'}
                {selectedCategory === 'romance' && 'Films romantiques'}
                {selectedCategory === 'thriller' && 'Thrillers'}
              </h1>
              <p className="mt-1 text-zinc-400">
                {filteredMovies.length} film{filteredMovies.length !== 1 ? 's' : ''} disponible
                {filteredMovies.length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Movies grid */}
            {filteredMovies.length > 0 ? (
              <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 ${
                isDesktopExpanded 
                  ? 'lg:grid-cols-3 xl:grid-cols-4' 
                  : 'lg:grid-cols-4 xl:grid-cols-5'
              }`}>
                {filteredMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onDownload={handleDownload}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-xl text-zinc-400">Aucun film trouvé</p>
                <p className="mt-2 text-sm text-zinc-500">
                  Essayez de modifier votre recherche ou de changer de catégorie
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      <MovieDetailsModal
        movie={selectedMovie}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onDownload={handleDownload}
      />

      <Toaster position="bottom-right" />
    </div>
  );
}
