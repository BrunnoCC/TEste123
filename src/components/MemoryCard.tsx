import { Memory } from '../lib/supabase';
import { Calendar, Heart } from 'lucide-react';

interface MemoryCardProps {
  memory: Memory;
}

export function MemoryCard({ memory }: MemoryCardProps) {
  const formattedDate = new Date(memory.date).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100/20 to-pink-100/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {memory.image_url && (
        <div className="relative h-80 overflow-hidden">
          <img
            src={memory.image_url}
            alt={memory.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      )}

      <div className="relative p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-gray-800 group-hover:text-rose-600 transition-colors duration-300">
            {memory.title}
          </h3>
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-pulse" />
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>{formattedDate}</span>
        </div>

        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {memory.description}
        </p>
      </div>

      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
          <Heart className="w-5 h-5 text-rose-500" />
        </div>
      </div>
    </div>
  );
}
