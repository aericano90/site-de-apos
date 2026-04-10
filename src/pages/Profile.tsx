import { currentUser, mockDuels, mockUsers } from '../data/mockData';
import { games } from '../data/mockData';
import { Star, Trophy, Shield, Swords, TrendingUp } from 'lucide-react';

export default function Profile() {
  const userDuels = [
    { ...mockDuels[0], result: 'win' as const },
    { ...mockDuels[1], result: 'loss' as const },
    { ...mockDuels[2], result: 'win' as const },
    { ...mockDuels[4], result: 'win' as const },
  ];

  const winRate = Math.round((currentUser.wins / (currentUser.wins + currentUser.losses)) * 100);

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16">
      {/* Profile Header */}
      <div className="bg-[#0d0d15] border-b border-white/10 px-4 py-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Avatar */}
          <div className="relative">
            <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-[#FFD700]/20 to-[#00ff88]/20 flex items-center justify-center text-6xl border-2 border-[#FFD700]/40 shadow-2xl shadow-yellow-500/20">
              {currentUser.avatar}
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#00ff88] rounded-full flex items-center justify-center text-black text-xs font-black">
              ✓
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-black text-white mb-1">{currentUser.name}</h1>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
              {currentUser.badges.map(b => (
                <span key={b} className="text-xs px-3 py-1 rounded-full bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/20 font-medium">
                  🏆 {b}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-6 justify-center md:justify-start">
              <div className="text-center">
                <div className="text-2xl font-black text-[#00ff88]">{currentUser.wins}</div>
                <div className="text-gray-500 text-xs">Vitórias</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-red-400">{currentUser.losses}</div>
                <div className="text-gray-500 text-xs">Derrotas</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-[#FFD700]">{winRate}%</div>
                <div className="text-gray-500 text-xs">Win Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-white flex items-center gap-1">
                  <Star size={18} className="text-yellow-400" fill="currentColor" />
                  {currentUser.rating}
                </div>
                <div className="text-gray-500 text-xs">Avaliação</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-[#00ff88]">{currentUser.reputation}%</div>
                <div className="text-gray-500 text-xs">Reputação</div>
              </div>
            </div>
          </div>

          {/* Edit Button */}
          <button className="px-6 py-2 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-all text-sm">
            Editar Perfil
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { label: 'Sequência atual', value: '3 vitórias', tone: 'text-[#00ff88]' },
            { label: 'Duelos do mês', value: '12 partidas', tone: 'text-[#FFD700]' },
            { label: 'Status', value: 'Elite em ascensão', tone: 'text-white' },
          ].map((item) => (
            <div key={item.label} className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-lg shadow-black/10">
              <div className="text-gray-500 text-xs uppercase tracking-[0.3em] mb-2">{item.label}</div>
              <div className={`text-2xl font-black ${item.tone}`}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Stats */}
          <div className="space-y-6">
            {/* Reputation Card */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="text-[#00ff88]" size={20} />
                <h3 className="text-white font-bold">Reputação</h3>
              </div>
              <div className="relative h-3 bg-white/10 rounded-full overflow-hidden mb-3">
                <div
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#00ff88] to-[#FFD700] rounded-full"
                  style={{ width: `${currentUser.reputation}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>0</span>
                <span className="text-[#00ff88] font-bold">{currentUser.reputation}/100</span>
                <span>100</span>
              </div>
              <p className="text-gray-500 text-xs mt-3">
                Baseado em fair play, pontualidade e avaliações de oponentes
              </p>
            </div>

            {/* Performance */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="text-[#FFD700]" size={20} />
                <h3 className="text-white font-bold">Desempenho por Jogo</h3>
              </div>
              <div className="space-y-3">
                {[
                  { game: 'Dominó', wins: 7, total: 9 },
                  { game: 'Quiz', wins: 5, total: 7 },
                  { game: 'Dama', wins: 3, total: 6 },
                ].map(item => (
                  <div key={item.game}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">{item.game}</span>
                      <span className="text-[#00ff88] font-bold">{item.wins}/{item.total}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#00ff88] to-[#FFD700] rounded-full"
                        style={{ width: `${(item.wins / item.total) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="text-[#FFD700]" size={20} />
                <h3 className="text-white font-bold">Conquistas</h3>
              </div>
              <div className="space-y-2">
                {[
                  { icon: '🏆', name: 'Novato Promissor', desc: 'Ganhou seus primeiros 5 duelos', earned: true },
                  { icon: '🔥', name: 'Em Chamas', desc: '5 vitórias consecutivas', earned: false },
                  { icon: '♟️', name: 'Mestre do Xadrez', desc: 'Vença 10 duelos de xadrez', earned: false },
                  { icon: '⭐', name: 'Lendário', desc: 'Alcance 4.8 de rating', earned: false },
                ].map(badge => (
                  <div key={badge.name} className={`flex items-center gap-3 p-3 rounded-xl ${badge.earned ? 'bg-[#FFD700]/10 border border-[#FFD700]/20' : 'bg-white/3 border border-white/5 opacity-40'}`}>
                    <span className="text-2xl">{badge.icon}</span>
                    <div>
                      <div className="text-white text-sm font-bold">{badge.name}</div>
                      <div className="text-gray-400 text-xs">{badge.desc}</div>
                    </div>
                    {badge.earned && <span className="ml-auto text-[#FFD700] text-xs font-bold">✓</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Duel History */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Swords className="text-[#FFD700]" size={20} />
              <h3 className="text-white font-bold text-xl">Histórico de Duelos</h3>
            </div>
            <div className="space-y-4">
              {userDuels.map((duel, i) => {
                const game = games.find(g => g.id === duel.game);
                const isWin = duel.result === 'win';
                const opponent = mockUsers[i % mockUsers.length];
                return (
                  <div key={duel.id + i} className={`p-5 rounded-2xl border transition-all ${
                    isWin ? 'bg-[#00ff88]/5 border-[#00ff88]/20' : 'bg-red-500/5 border-red-500/20'
                  }`}>
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-4">
                        {/* Result badge */}
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm ${
                          isWin ? 'bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                        }`}>
                          {isWin ? 'VIT' : 'DER'}
                        </div>
                        <div>
                          <div className="text-white font-bold">{game?.icon} {game?.name}</div>
                          <div className="text-gray-400 text-sm">
                            vs <span className="text-white">{opponent.avatar} {opponent.name}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className={`font-bold ${isWin ? 'text-[#00ff88]' : 'text-red-400'}`}>
                          {isWin ? '+ ' : '- '}{duel.stake.estimatedValue}
                        </div>
                        <div className="text-gray-500 text-xs">{duel.stake.description}</div>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-gray-500">
                      <span>Árbitro presente • Partida gravada</span>
                      <div className="flex items-center gap-1">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={10} className={s <= (isWin ? 5 : 3) ? 'text-yellow-400' : 'text-gray-600'} fill={s <= (isWin ? 5 : 3) ? 'currentColor' : 'none'} />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Top Players */}
            <div className="mt-8">
              <h3 className="text-white font-bold text-xl mb-4">🏆 Top Jogadores</h3>
              <div className="space-y-3">
                {mockUsers.slice(0, 5).map((u, i) => (
                  <div key={u.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#FFD700]/20 transition-all">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${
                      i === 0 ? 'bg-[#FFD700] text-black' : i === 1 ? 'bg-gray-400 text-black' : i === 2 ? 'bg-amber-700 text-white' : 'bg-white/10 text-gray-400'
                    }`}>
                      {i + 1}
                    </div>
                    <div className="text-2xl">{u.avatar}</div>
                    <div className="flex-1">
                      <div className="text-white font-bold text-sm">{u.name}</div>
                      <div className="text-gray-400 text-xs">{u.wins}V/{u.losses}D • {u.reputation}% rep</div>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400 text-sm font-bold">
                      <Star size={12} fill="currentColor" />
                      {u.rating}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
