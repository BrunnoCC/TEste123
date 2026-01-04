import { Heart, Sparkles } from 'lucide-react';

interface HeaderProps {
  onAdminClick?: () => void;
  showAdmin?: boolean;
}

export function Header({ onAdminClick, showAdmin }: HeaderProps) {
  return (
    <header className="relative bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white py-12 px-6 shadow-2xl overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />

      <div className="relative max-w-6xl mx-auto text-center space-y-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="w-8 h-8 animate-pulse" />
          <Heart className="w-10 h-10 fill-white animate-pulse" />
          <Sparkles className="w-8 h-8 animate-pulse" />
        </div>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight drop-shadow-lg">
          Nossas Memórias
        </h1>

        <p className="text-xl md:text-2xl text-rose-50 max-w-2xl mx-auto drop-shadow">
          Um álbum especial de momentos inesquecíveis
        </p>

        {showAdmin && (
          <button
            onClick={onAdminClick}
            className="mt-6 px-6 py-2 bg-white text-rose-600 rounded-full font-semibold hover:bg-rose-50 transition-colors duration-300 shadow-lg"
          >
            Adicionar Memória
          </button>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
    </header>
  );
}
