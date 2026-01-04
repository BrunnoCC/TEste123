import { useState, useEffect } from 'react';
import { supabase, Memory } from './lib/supabase';
import { Header } from './components/Header';
import { MemoryCard } from './components/MemoryCard';
import { AdminPanel } from './components/AdminPanel';
import { Heart, Sparkles, Lock } from 'lucide-react';

function App() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);

  const ADMIN_PASSWORD = 'natal2024';

  useEffect(() => {
    fetchMemories();
  }, []);

  const fetchMemories = async () => {
    try {
      const { data, error } = await supabase
        .from('memories')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      setMemories(data || []);
    } catch (error) {
      console.error('Erro ao carregar memórias:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminClick = () => {
    if (isAuthenticated) {
      setShowAdmin(true);
    } else {
      setShowPasswordPrompt(true);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setShowPasswordPrompt(false);
      setShowAdmin(true);
      setPassword('');
    } else {
      alert('Senha incorreta!');
      setPassword('');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Heart className="w-16 h-16 text-rose-500 fill-rose-500 animate-pulse mx-auto" />
          <p className="text-xl text-gray-600">Carregando memórias...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-50">
      <Header onAdminClick={handleAdminClick} showAdmin={!showPasswordPrompt} />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {memories.length === 0 ? (
          <div className="text-center py-20 space-y-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="w-12 h-12 text-rose-400 animate-pulse" />
              <Heart className="w-16 h-16 text-rose-500 fill-rose-500" />
              <Sparkles className="w-12 h-12 text-rose-400 animate-pulse" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800">
              Comece a criar suas memórias!
            </h2>
            <p className="text-gray-600 max-w-md mx-auto">
              Adicione fotos e histórias especiais para criar um álbum de momentos inesquecíveis.
            </p>
            <button
              onClick={handleAdminClick}
              className="mt-6 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-semibold hover:from-rose-600 hover:to-pink-600 transition-all shadow-lg transform hover:scale-105"
            >
              Adicionar Primeira Memória
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {memories.map((memory, index) => (
              <div
                key={memory.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <MemoryCard memory={memory} />
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="text-center py-8 text-gray-600">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
          <p>Feito com amor</p>
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
        </div>
        <p className="text-sm">Presente de Natal 2024</p>
      </footer>

      {showAdmin && (
        <AdminPanel
          onClose={() => setShowAdmin(false)}
          onMemoryAdded={fetchMemories}
        />
      )}

      {showPasswordPrompt && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8">
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="p-4 bg-rose-100 rounded-full">
                  <Lock className="w-8 h-8 text-rose-600" />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Área Administrativa
                </h2>
                <p className="text-gray-600">
                  Digite a senha para adicionar memórias
                </p>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Senha"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                  autoFocus
                />

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPasswordPrompt(false);
                      setPassword('');
                    }}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-semibold hover:from-rose-600 hover:to-pink-600 transition-all shadow-lg"
                  >
                    Entrar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
