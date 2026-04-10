import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swords, Filter, Search, Star, Clock, Plus, Zap } from 'lucide-react';
import { mockDuels, games } from '../data/mockData';
import { GameType, Duel } from '../types';

export default function Lobby() {
  const [filter, setFilter] = useState<GameType | 'all'>('all');
  const [search, setSearch] = useState('');
  const [acceptedDuel, setAcceptedDuel] = useState<string | null>(null);

  const filtered = mockDuels.filter((d) => {
    if (filter !== 'all' && d.game !== filter) return false;
    if (search && !d.creator.name.toLowerCase().includes(search.toLowerCase()) &&
        !d.stake.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  function timeAgo(date: Date) {
    const mins = Math.floor((Date.now() - date.getTime()) / 60000);
    if (mins < 1) return 'agora';
    if (mins < 60) return `${mins}min atrás`;
    return `${Math.floor(mins / 60)}h atrás`;
  }

  function handleAccept(duelId: string) {
    setAcceptedDuel(duelId);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16">
      {/* Header */}
      <div className="bg-[#0d0d15] border-b border-white/10 px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-black text-white flex items-center gap-3">
                <Swords className="text-[#FFD700]" size={28} />
                Lobby de Duelos
              </h1>
              <p className="text-gray-400 mt-1">
                <span className="text-[#00ff88] font-bold">{mockDuels.filter(d => d.status === 'open').length}</span> duelos abertos •{' '}
                <span className="text-[#FFD700] font-bold">{mockDuels.filter(d => d.status === 'active').length}</span> em andamento
              </p>
            </div>
            <Link
              to="/create-duel"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold hover:shadow-lg hover:shadow-yellow-500/20 transition-all hover:scale-105"
            >
              <Plus size={18} />
              Criar Duelo
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 mb-6">
            {[
              { label: 'Duelos abertos', value: mockDuels.filter((d) => d.status === 'open').length, icon: '⚔️' },
              { label: 'Em andamento', value: mockDuels.filter((d) => d.status === 'active').length, icon: '🔥' },
              { label: 'Jogos disponíveis', value: games.length, icon: '🎮' },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-2xl">{item.icon}</div>
                  <div className="text-xs uppercase tracking-[0.3em] text-gray-500">Live</div>
                </div>
                <div className="text-white text-2xl font-black">{item.value}</div>
                <div className="text-gray-400 text-sm mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Buscar por jogador ou prêmio..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]/50 text-sm"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto">
              <Filter size={16} className="text-gray-500 flex-shrink-0" />
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap flex-shrink-0 transition-all ${
                  filter === 'all' ? 'bg-[#FFD700] text-black' : 'bg-white/5 text-gray-400 hover:text-white'
                }`}
              >
                Todos
              </button>
              {games.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setFilter(g.id as GameType)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap flex-shrink-0 transition-all ${
                    filter === g.id ? 'bg-[#FFD700] text-black' : 'bg-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  {g.icon} {g.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Duels Grid */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        {acceptedDuel && (
          <div className="mb-6 p-4 rounded-2xl bg-[#00ff88]/10 border border-[#00ff88]/30 flex items-center gap-3 backdrop-blur-sm">
            <Zap size={20} className="text-[#00ff88]" />
            <div>
              <div className="text-[#00ff88] font-bold">Duelo Aceito! Aguardando confirmação do oponente...</div>
              <div className="text-gray-400 text-sm">Você receberá uma notificação quando a sala estiver pronta.</div>
            </div>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <div className="text-white font-bold text-xl mb-2">Nenhum duelo encontrado</div>
            <div className="text-gray-400 mb-6">Seja o primeiro a criar um duelo!</div>
            <Link to="/create-duel" className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold">
              Criar Duelo
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((duel) => (
              <DuelCard key={duel.id} duel={duel} onAccept={handleAccept} accepted={acceptedDuel === duel.id} timeAgo={timeAgo} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function DuelCard({ duel, onAccept, accepted, timeAgo }: {
  duel: Duel;
  onAccept: (id: string) => void;
  accepted: boolean;
  timeAgo: (d: Date) => string;
}) {
  const game = games.find((g) => g.id === duel.game);
  const isActive = duel.status === 'active';

  return (
    <div className={`relative p-6 rounded-2xl border transition-all group ${
      isActive
        ? 'bg-gradient-to-br from-[#FFD700]/10 via-white/5 to-transparent border-[#FFD700]/30 shadow-lg shadow-[#FFD700]/10'
        : 'bg-gradient-to-br from-white/5 to-transparent border-white/10 hover:border-[#FFD700]/30 hover:shadow-lg hover:shadow-black/20'
    }`}>
      {isActive && (
        <div className="absolute top-4 right-4 flex items-center gap-1.5 text-xs text-[#00ff88] font-medium">
          <span className="w-2 h-2 bg-[#00ff88] rounded-full animate-pulse"></span>
          AO VIVO
        </div>
      )}

      {/* Creator */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-xl border border-white/10">
          {duel.creator.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-semibold text-sm truncate">{duel.creator.name}</div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-yellow-400 flex items-center gap-0.5">
              <Star size={10} fill="currentColor" /> {duel.creator.rating}
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-400">{duel.creator.wins}V {duel.creator.losses}D</span>
            <span className="text-gray-500">•</span>
            <span className="text-[#00ff88] text-xs">{duel.creator.reputation}% rep</span>
          </div>
        </div>
      </div>

      {/* VS Badge */}
      {isActive && duel.opponent && (
        <div className="flex items-center gap-2 mb-4 p-3 rounded-xl bg-black/20">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-lg">{duel.creator.avatar}</span>
            <span className="text-white text-xs font-medium truncate">{duel.creator.name.split(' ')[0]}</span>
          </div>
          <div className="text-[#FFD700] font-black text-sm">VS</div>
          <div className="flex items-center gap-2 flex-1 flex-row-reverse">
            <span className="text-lg">{duel.opponent.avatar}</span>
            <span className="text-white text-xs font-medium truncate">{duel.opponent.name.split(' ')[0]}</span>
          </div>
        </div>
      )}

      {/* Prize */}
      <div className="p-4 rounded-xl bg-gradient-to-br from-[#FFD700]/10 to-transparent border border-[#FFD700]/20 mb-4 text-center backdrop-blur-sm">
        <div className="text-3xl mb-1">{duel.stake.image}</div>
        <div className="text-white font-bold text-sm">{duel.stake.description}</div>
        <div className="text-[#FFD700] text-sm font-bold mt-1">{duel.stake.estimatedValue}</div>
      </div>

      {/* Game + Time */}
      <div className="flex items-center justify-between mb-4 text-xs text-gray-400">
        <span className="flex items-center gap-1.5">
          <span>{game?.icon}</span>
          <span className="text-white">{game?.name}</span>
        </span>
        <span className="flex items-center gap-1">
          <Clock size={10} /> {timeAgo(duel.createdAt)}
        </span>
      </div>

      {/* Creator's badges */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {duel.creator.badges.slice(0, 2).map((b) => (
          <span key={b} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
            🏆 {b}
          </span>
        ))}
      </div>

      {/* Action */}
      {isActive ? (
        <button disabled className="w-full py-3 rounded-xl bg-white/5 text-gray-500 text-sm font-medium cursor-not-allowed">
          Duelo em andamento...
        </button>
      ) : accepted ? (
        <button disabled className="w-full py-3 rounded-xl bg-[#00ff88]/20 text-[#00ff88] text-sm font-bold cursor-not-allowed flex items-center justify-center gap-2">
          <Zap size={14} /> Duelo Aceito!
        </button>
      ) : (
        <button
          onClick={() => onAccept(duel.id)}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold text-sm hover:shadow-lg hover:shadow-yellow-500/20 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
        >
          <Swords size={15} />
          Aceitar Duelo
        </button>
      )}
    </div>
  );
}
