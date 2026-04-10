import { useState } from 'react';
import { Link } from 'react-router-dom';
import { games } from '../data/mockData';
import { Clock, Users, Zap, ChevronRight } from 'lucide-react';

export default function Games() {
  const [selected, setSelected] = useState<string | null>(null);
  const categories = ['Todos', 'Estratégia', 'Memória', 'Conhecimento', 'Cartas'];
  const [cat, setCat] = useState('Todos');

  const filtered = cat === 'Todos' ? games : games.filter(g => g.category === cat);

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16">
      {/* Header */}
      <div className="bg-[#0d0d15] border-b border-white/10 px-4 py-10">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-black text-white mb-3">
            Arena de <span className="text-[#00ff88]">Jogos</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Escolha seu jogo, crie um duelo e desafie alguém. Pura habilidade — zero azar.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  cat === c
                    ? 'bg-[#00ff88] text-black font-bold'
                    : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((game) => (
            <div
              key={game.id}
              onClick={() => setSelected(selected === game.id ? null : game.id)}
              className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                selected === game.id
                  ? 'border-[#00ff88]/50 bg-[#00ff88]/5 shadow-lg shadow-[#00ff88]/10'
                  : 'border-white/10 bg-white/5 hover:border-[#FFD700]/30 hover:bg-[#FFD700]/5'
              }`}
            >
              {/* Icon + Name */}
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl">{game.icon}</div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  game.difficulty === 'Fácil'
                    ? 'bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20'
                    : game.difficulty === 'Médio'
                    ? 'bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/20'
                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                  {game.difficulty}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{game.name}</h3>
              <p className="text-gray-400 text-sm mb-5 leading-relaxed">{game.description}</p>

              <div className="flex items-center gap-4 text-xs text-gray-500 mb-5">
                <span className="flex items-center gap-1.5">
                  <Users size={13} className="text-[#00ff88]" /> {game.players} jogadores
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={13} className="text-[#FFD700]" /> {game.avgDuration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap size={13} className="text-purple-400" /> {game.category}
                </span>
              </div>

              {selected === game.id ? (
                <div className="space-y-2">
                  <Link
                    to={`/play/${game.id}`}
                    className="w-full py-3 rounded-xl bg-[#00ff88]/10 border border-[#00ff88]/30 text-[#00ff88] text-sm flex items-center justify-center gap-2 hover:bg-[#00ff88]/20 transition-all"
                  >
                    🎮 Abrir demo jogável
                  </Link>
                  <Link
                    to="/create-duel"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
                  >
                    Criar Duelo neste Jogo
                  </Link>
                  <Link
                    to="/lobby"
                    className="w-full py-2.5 rounded-xl border border-[#00ff88]/30 text-[#00ff88] text-sm flex items-center justify-center gap-2 hover:bg-[#00ff88]/10 transition-all"
                  >
                    Ver Duelos Abertos <ChevronRight size={14} />
                  </Link>
                </div>
              ) : (
                <div className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 text-sm text-center">
                  Clique para ver opções
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Info Banner */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="p-8 rounded-2xl bg-gradient-to-r from-[#FFD700]/10 to-[#00ff88]/10 border border-[#FFD700]/20">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-5xl">⚖️</div>
            <div>
              <h3 className="text-white font-bold text-xl mb-2">Por que apostas de habilidade são legais?</h3>
              <p className="text-gray-400 leading-relaxed">
                No Brasil, apostas em jogos de azar são regulamentadas pelo governo. No entanto,{' '}
                <strong className="text-white">apostas de habilidade entre particulares</strong> — como uma partida
                de dominó ou xadrez — seguem o princípio do livre acordo entre adultos. O resultado é determinado
                exclusivamente pela competência do jogador, não por chance aleatória. DuelBet opera como
                uma plataforma de organização desses duelos, seguindo as melhores práticas legais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
