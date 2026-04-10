import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { games } from '../data/mockData';
import { GameType } from '../types';
import { CheckCircle, ChevronRight, Shield, Users, Globe, Link2 } from 'lucide-react';

const steps = ['Escolher Jogo', 'Definir Aposta', 'Configurar Duelo', 'Confirmar'];

export default function CreateDuel() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selectedGame, setSelectedGame] = useState<GameType | null>(null);
  const [stakeDesc, setStakeDesc] = useState('');
  const [stakeValue, setStakeValue] = useState('');
  const [stakeIcon, setStakeIcon] = useState('📦');
  const [mode, setMode] = useState<'public' | 'private'>('public');
  const [hasItem, setHasItem] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const game = games.find(g => g.id === selectedGame);

  const emojiOptions = ['📺', '📱', '💻', '🎮', '⌚', '🎧', '📷', '🚗', '💰', '📦', '👟', '🎒'];

  function handleNext() {
    if (step < steps.length - 1) setStep(s => s + 1);
    else {
      setSubmitted(true);
      setTimeout(() => navigate('/lobby'), 2500);
    }
  }

  function canNext() {
    if (step === 0) return selectedGame !== null;
    if (step === 1) return stakeDesc.length > 3 && stakeValue.length > 0;
    if (step === 2) return hasItem;
    return true;
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center px-4">
          <div className="text-8xl mb-6 animate-bounce">⚔️</div>
          <h2 className="text-4xl font-black text-white mb-4">Duelo Criado!</h2>
          <p className="text-gray-400 text-lg mb-2">Seu duelo foi publicado no lobby.</p>
          <p className="text-[#00ff88]">Aguardando um oponente corajoso...</p>
          <div className="mt-8 flex items-center justify-center gap-2 text-gray-500">
            <div className="w-2 h-2 bg-[#FFD700] rounded-full animate-ping"></div>
            Redirecionando para o lobby...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-white mb-3">
            Criar <span className="text-[#FFD700]">Duelo</span>
          </h1>
          <p className="text-gray-400">Configure seu desafio e publique no lobby</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  i < step
                    ? 'bg-[#00ff88] text-black'
                    : i === step
                    ? 'bg-[#FFD700] text-black'
                    : 'bg-white/10 text-gray-500'
                }`}>
                  {i < step ? <CheckCircle size={18} /> : i + 1}
                </div>
                <div className={`text-xs mt-2 font-medium hidden sm:block ${
                  i === step ? 'text-[#FFD700]' : i < step ? 'text-[#00ff88]' : 'text-gray-600'
                }`}>
                  {s}
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 transition-all ${i < step ? 'bg-[#00ff88]' : 'bg-white/10'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
          {/* Step 0: Choose Game */}
          {step === 0 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-6">Qual jogo será o duelo?</h2>
              <div className="grid grid-cols-2 gap-3">
                {games.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setSelectedGame(g.id as GameType)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      selectedGame === g.id
                        ? 'border-[#FFD700] bg-[#FFD700]/10 shadow-lg shadow-yellow-500/10'
                        : 'border-white/10 bg-white/5 hover:border-[#FFD700]/30'
                    }`}
                  >
                    <div className="text-2xl mb-2">{g.icon}</div>
                    <div className="text-white font-bold text-sm">{g.name}</div>
                    <div className="text-gray-500 text-xs mt-1">{g.avgDuration}</div>
                    <div className={`text-xs mt-2 font-medium ${
                      g.difficulty === 'Fácil' ? 'text-[#00ff88]' : g.difficulty === 'Médio' ? 'text-[#FFD700]' : 'text-red-400'
                    }`}>
                      {g.difficulty}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Define Stake */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-2">O que você está apostando?</h2>
              <p className="text-gray-400 text-sm mb-6">Descreva o item ou valor que você coloca em jogo. O oponente deve apostar algo de valor equivalente.</p>

              <div className="mb-6">
                <label className="text-gray-300 text-sm font-medium mb-3 block">Ícone do prêmio</label>
                <div className="flex flex-wrap gap-2">
                  {emojiOptions.map(e => (
                    <button
                      key={e}
                      onClick={() => setStakeIcon(e)}
                      className={`w-10 h-10 rounded-lg text-xl flex items-center justify-center transition-all ${
                        stakeIcon === e ? 'bg-[#FFD700]/20 border-2 border-[#FFD700]' : 'bg-white/5 border border-white/10 hover:border-white/30'
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="text-gray-300 text-sm font-medium mb-2 block">Descrição do prêmio *</label>
                <input
                  type="text"
                  placeholder="Ex: TV Samsung 40&quot; 4K, iPhone 14, R$ 500..."
                  value={stakeDesc}
                  onChange={e => setStakeDesc(e.target.value)}
                  className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FFD700]/50 text-sm"
                />
              </div>

              <div className="mb-6">
                <label className="text-gray-300 text-sm font-medium mb-2 block">Valor estimado *</label>
                <input
                  type="text"
                  placeholder="Ex: R$ 1.800"
                  value={stakeValue}
                  onChange={e => setStakeValue(e.target.value)}
                  className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FFD700]/50 text-sm"
                />
              </div>

              {stakeDesc && stakeValue && (
                <div className="p-4 rounded-xl bg-[#FFD700]/10 border border-[#FFD700]/30 text-center">
                  <div className="text-4xl mb-2">{stakeIcon}</div>
                  <div className="text-white font-bold">{stakeDesc}</div>
                  <div className="text-[#FFD700] font-bold">{stakeValue}</div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Configure */}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-6">Configurar Duelo</h2>

              <div className="mb-6">
                <label className="text-gray-300 text-sm font-medium mb-3 block">Visibilidade</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setMode('public')}
                    className={`p-4 rounded-xl border text-center transition-all ${
                      mode === 'public' ? 'border-[#FFD700] bg-[#FFD700]/10' : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <Globe size={24} className={`mx-auto mb-2 ${mode === 'public' ? 'text-[#FFD700]' : 'text-gray-400'}`} />
                    <div className="text-white font-bold text-sm">Público</div>
                    <div className="text-gray-500 text-xs">Qualquer um pode aceitar</div>
                  </button>
                  <button
                    onClick={() => setMode('private')}
                    className={`p-4 rounded-xl border text-center transition-all ${
                      mode === 'private' ? 'border-[#FFD700] bg-[#FFD700]/10' : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <Link2 size={24} className={`mx-auto mb-2 ${mode === 'private' ? 'text-[#FFD700]' : 'text-gray-400'}`} />
                    <div className="text-white font-bold text-sm">Privado</div>
                    <div className="text-gray-500 text-xs">Só via link de convite</div>
                  </button>
                </div>
              </div>

              <div className="mb-6 p-4 rounded-xl bg-[#00ff88]/5 border border-[#00ff88]/20">
                <div className="flex items-start gap-3">
                  <Shield size={20} className="text-[#00ff88] mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-bold text-sm mb-1">Confirmação de Posse</div>
                    <div className="text-gray-400 text-xs mb-3">
                      Ao criar o duelo, você declara que realmente possui o item apostado e se compromete
                      a entregá-lo ao vencedor. Sua reputação está em jogo.
                    </div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <div
                        onClick={() => setHasItem(!hasItem)}
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                          hasItem ? 'bg-[#00ff88] border-[#00ff88]' : 'border-gray-500'
                        }`}
                      >
                        {hasItem && <CheckCircle size={12} className="text-black" />}
                      </div>
                      <span className="text-gray-300 text-sm">
                        Confirmo que possuo <strong className="text-white">"{stakeDesc || 'o item apostado'}"</strong> e me comprometo com as regras do duelo.
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <Users size={16} className="text-[#FFD700]" />
                  <span className="text-white font-bold text-sm">Árbitro Voluntário</span>
                </div>
                <p className="text-gray-400 text-xs">
                  Um árbitro certificado poderá ser designado para acompanhar o jogo e resolver disputas.
                  Isso garante total transparência para ambos os lados.
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && game && (
            <div>
              <h2 className="text-xl font-bold text-white mb-6">Resumo do Duelo</h2>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <span className="text-gray-400">Jogo</span>
                  <span className="text-white font-bold">{game.icon} {game.name}</span>
                </div>
                <div className="p-4 rounded-xl bg-[#FFD700]/10 border border-[#FFD700]/30 text-center">
                  <div className="text-4xl mb-2">{stakeIcon}</div>
                  <div className="text-white font-bold">{stakeDesc}</div>
                  <div className="text-[#FFD700] font-bold">{stakeValue}</div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <span className="text-gray-400">Visibilidade</span>
                  <span className="text-white font-bold">{mode === 'public' ? '🌍 Público' : '🔒 Privado'}</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <span className="text-gray-400">Duração estimada</span>
                  <span className="text-white font-bold">{game.avgDuration}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20 mb-4">
                <p className="text-red-300 text-xs">
                  ⚠️ <strong>Aviso Legal:</strong> Ao publicar este duelo você concorda com os Termos de Uso do DuelBet.
                  Isto é uma aposta de habilidade entre particulares. Apenas maiores de 18 anos.
                  O DuelBet não é responsável pela transferência dos prêmios entre os participantes.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => setStep(s => Math.max(0, s - 1))}
            disabled={step === 0}
            className="px-6 py-3 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Voltar
          </button>
          <button
            onClick={handleNext}
            disabled={!canNext()}
            className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold hover:shadow-lg hover:shadow-yellow-500/20 transition-all hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {step === steps.length - 1 ? '🚀 Publicar Duelo' : 'Próximo'}
            {step < steps.length - 1 && <ChevronRight size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
