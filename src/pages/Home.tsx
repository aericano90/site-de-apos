import { Link } from 'react-router-dom';
import { Swords, Shield, Trophy, Users, ChevronRight, Star, Zap, CheckCircle } from 'lucide-react';
import { games, mockDuels } from '../data/mockData';

export default function Home() {
  const steps = [
    {
      icon: <Swords size={28} className="text-[#FFD700]" />,
      title: 'Crie um Duelo',
      desc: 'Escolha o jogo, descreva o que você está apostando e defina as regras.',
      num: '01',
    },
    {
      icon: <Users size={28} className="text-[#00ff88]" />,
      title: 'Encontre um Oponente',
      desc: 'Publique no lobby ou convide um amigo. Ele aceita a aposta e o jogo começa.',
      num: '02',
    },
    {
      icon: <Trophy size={28} className="text-[#FFD700]" />,
      title: 'Jogue e Ganhe',
      desc: 'Prove sua habilidade no duelo. Quem vencer leva o prêmio. Sem sorte, só talento!',
      num: '03',
    },
  ];

  const stats = [
    { label: 'Duelos Ativos', value: '1.247', icon: '⚔️' },
    { label: 'Em Disputa Agora', value: 'R$ 2.3M', icon: '💰' },
    { label: 'Jogadores', value: '48.5K', icon: '🧑‍🤝‍🧑' },
    { label: 'Taxa de Fair Play', value: '99.2%', icon: '🛡️' },
  ];

  const features = [
    'Jogos 100% de habilidade — sem sorte ou azar',
    'Sistema de árbitros voluntários imparciais',
    'Replay gravado de todas as partidas',
    'Reputação pública — trapaceiros são banidos',
    'Confirme o prêmio antes de jogar',
    'Chat ao vivo durante o duelo',
    'Denuncie irregularidades facilmente',
    'Badges e conquistas por desempenho',
  ];

  const openDuels = mockDuels.filter((d) => d.status === 'open').slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/60 via-transparent to-[#0a0a0f]" />

        {/* Animated orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFD700]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00ff88]/5 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/30 text-[#FFD700] text-sm font-medium mb-8">
            <Zap size={14} />
            Apostas de habilidade — Legal e Justo
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            Aposte o que tem.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#ff8c00]">
              Ganhe o que quer.
            </span>
            <br />
            <span className="text-[#00ff88]">Prove sua habilidade.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            A primeira plataforma de <strong className="text-white">apostas 1x1 de habilidade</strong> do Brasil.
            Desafie qualquer pessoa em jogos honestos. Quem for melhor leva tudo — sem sorte, sem fraude.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/lobby"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-black text-lg hover:shadow-xl hover:shadow-yellow-500/30 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <Swords size={20} />
              Ver Duelos Abertos
            </Link>
            <Link
              to="/create-duel"
              className="px-8 py-4 rounded-xl border-2 border-[#00ff88]/50 text-[#00ff88] font-bold text-lg hover:bg-[#00ff88]/10 hover:border-[#00ff88] transition-all flex items-center justify-center gap-2"
            >
              <ChevronRight size={20} />
              Criar Meu Duelo
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 animate-bounce">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-gray-500 to-transparent" />
        </div>
      </section>

      {/* Premium Snapshot */}
      <section className="px-4 -mt-16 relative z-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
          <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-black/20">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 text-[#00ff88] text-xs font-bold mb-3">
                  AO VIVO AGORA
                </div>
                <h2 className="text-3xl font-black text-white mb-2">A arena pronta para partida instantânea</h2>
                <p className="text-gray-400 max-w-2xl">
                  Jogos jogáveis, duelos abertos e apostas definidas antes do início. Tudo com foco em habilidade e leitura rápida.
                </p>
              </div>
              <div className="hidden md:flex flex-col items-end gap-2">
                <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white">
                  <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
                  18 salas ativas
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-[0.35em]">Performance ao vivo</div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { label: 'Tempo médio', value: '12 min' },
                { label: 'Jogos ativos', value: '7 modos' },
                { label: 'Reputação média', value: '96%' },
              ].map((item) => (
                <div key={item.label} className="p-4 rounded-2xl bg-black/20 border border-white/10">
                  <div className="text-gray-500 text-xs uppercase tracking-[0.3em] mb-2">{item.label}</div>
                  <div className="text-white text-2xl font-black">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {[
              { title: 'Fair play verificado', desc: 'Regras claras, árbitros e histórico público.' },
              { title: 'Duelos diretos', desc: 'Entre na sala sem fluxo extra e jogue sem fricção.' },
              { title: 'Progressão real', desc: 'Partidas contam para reputação e desempenho.' },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-3xl bg-white/5 border border-white/10 hover:border-[#FFD700]/25 transition-all">
                <div className="text-[#FFD700] text-xs uppercase tracking-[0.3em] mb-2">Destaque</div>
                <div className="text-white font-bold text-lg mb-2">{item.title}</div>
                <div className="text-gray-400 text-sm leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-[#FFD700]/10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-black text-[#FFD700]">{stat.value}</div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">
              Como <span className="text-[#FFD700]">Funciona</span>
            </h2>
            <p className="text-gray-400 text-lg">3 passos simples para começar seu duelo</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className="relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-[#FFD700]/30 transition-all group"
              >
                <div className="absolute top-6 right-6 text-6xl font-black text-white/5 group-hover:text-[#FFD700]/10 transition-colors">
                  {step.num}
                </div>
                <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Games Preview */}
      <section className="py-24 px-4 bg-[#0d0d15]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">
              Jogos <span className="text-[#00ff88]">Disponíveis</span>
            </h2>
            <p className="text-gray-400 text-lg">7 jogos de habilidade. Todos 1x1. Todos honestos.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {games.map((game) => (
              <Link
                key={game.id}
                to={`/play/${game.id}`}
                className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-[#FFD700]/40 hover:bg-[#FFD700]/5 transition-all group text-center"
              >
                <div className="text-4xl mb-4">{game.icon}</div>
                <div className="text-white font-bold mb-1">{game.name}</div>
                <div className="text-gray-500 text-xs mb-3">{game.avgDuration}</div>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    game.difficulty === 'Fácil'
                      ? 'bg-[#00ff88]/10 text-[#00ff88]'
                      : game.difficulty === 'Médio'
                      ? 'bg-[#FFD700]/10 text-[#FFD700]'
                      : 'bg-red-500/10 text-red-400'
                  }`}
                >
                  {game.difficulty}
                </span>
                <div className="mt-4 text-xs font-semibold text-[#00ff88] opacity-0 group-hover:opacity-100 transition-all">
                  Jogar agora
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/games"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#00ff88]/30 text-[#00ff88] hover:bg-[#00ff88]/10 transition-all"
            >
              Ver todos os jogos <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Live Duels Preview */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-black text-white mb-2">
                Duelos <span className="text-[#FFD700]">Abertos</span>
              </h2>
              <p className="text-gray-400">Aceite um duelo agora e prove quem é melhor</p>
            </div>
            <Link to="/lobby" className="flex items-center gap-2 text-[#FFD700] hover:underline font-medium">
              Ver todos <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {openDuels.map((duel) => (
              <div
                key={duel.id}
                className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-[#FFD700]/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-lg">
                    {duel.creator.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{duel.creator.name}</div>
                    <div className="flex items-center gap-1 text-yellow-400 text-xs">
                      <Star size={10} fill="currentColor" />
                      {duel.creator.rating} • {duel.creator.wins}V/{duel.creator.losses}D
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#FFD700]/5 border border-[#FFD700]/20 mb-4 text-center">
                  <div className="text-3xl mb-1">{duel.stake.image}</div>
                  <div className="text-white font-bold">{duel.stake.description}</div>
                  <div className="text-[#FFD700] text-sm font-medium">{duel.stake.estimatedValue}</div>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400 text-sm">
                    Jogo:{' '}
                    <span className="text-white">
                      {games.find((g) => g.id === duel.game)?.name}
                    </span>
                  </span>
                  <span className="text-[#00ff88] text-xs font-medium flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#00ff88] rounded-full animate-pulse"></span>
                    Aberto
                  </span>
                </div>
                <Link
                  to="/lobby"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
                >
                  <Swords size={16} />
                  Aceitar Duelo
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="py-24 px-4 bg-[#0d0d15]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/30 text-[#00ff88] text-sm font-medium mb-6">
              <Shield size={14} />
              Plataforma 100% Segura e Justa
            </div>
            <h2 className="text-4xl font-black text-white mb-6">
              Não é jogo de azar.
              <br />
              <span className="text-[#00ff88]">É habilidade pura.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Diferente de cassinos e apostas esportivas, no DuelBet o resultado é 100% determinado pela
              <strong className="text-white"> sua habilidade no jogo</strong>. Nenhum algoritmo, nenhuma chance
              aleatória. Você contra outra pessoa, num jogo que ambos conhecem.
            </p>
            <div className="space-y-3">
              {features.map((f) => (
                <div key={f} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-[#00ff88] flex-shrink-0" />
                  <span className="text-gray-300">{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '⚔️', title: 'Duelo Justo', desc: 'Ambos concordam com as regras antes de começar' },
              { icon: '🎬', title: 'Replay', desc: 'Toda partida é gravada e disponível para revisão' },
              { icon: '👨‍⚖️', title: 'Árbitros', desc: 'Usuários certificados resolvem disputas' },
              { icon: '🚫', title: 'Zero Tolerância', desc: 'Trapaceiros são banidos permanentemente' },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="text-white font-bold mb-2">{item.title}</div>
                <div className="text-gray-400 text-sm">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl font-black text-white mb-6">
            Pronto para o <span className="text-[#FFD700]">desafio</span>?
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Cadastre-se gratuitamente, crie seu primeiro duelo e prove ao mundo quem é o melhor.
          </p>
          <Link
            to="/lobby"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-black text-xl hover:shadow-2xl hover:shadow-yellow-500/30 hover:scale-105 transition-all"
          >
            <Swords size={24} />
            Entrar na Arena
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#ff8c00] flex items-center justify-center">
              <Swords size={16} className="text-black" />
            </div>
            <span className="font-bold text-white">DUEL<span className="text-[#FFD700]">BET</span></span>
          </div>
          <p className="text-gray-500 text-sm text-center">
            ⚠️ DuelBet é uma plataforma de apostas de <strong className="text-gray-400">habilidade entre particulares</strong>. Não é jogo de azar.
            Jogue com responsabilidade. Apenas maiores de 18 anos.
          </p>
          <p className="text-gray-600 text-sm">© 2025 DuelBet. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
