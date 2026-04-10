import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Zap } from 'lucide-react';

type Piece = [number, number];

function generatePieces(): Piece[] {
  const all: Piece[] = [];
  for (let i = 0; i <= 6; i++) for (let j = i; j <= 6; j++) all.push([i, j]);
  return all.sort(() => Math.random() - 0.5);
}

function DominoTile({ piece, onClick, selected, disabled }: {
  piece: Piece;
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
}) {
  const dots = (n: number) => {
    const positions: Record<number, string[]> = {
      0: [],
      1: ['center'],
      2: ['top-left', 'bottom-right'],
      3: ['top-left', 'center', 'bottom-right'],
      4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
      6: ['top-left', 'top-right', 'mid-left', 'mid-right', 'bottom-left', 'bottom-right'],
    };
    return positions[n] || [];
  };

  const DotGrid = ({ n }: { n: number }) => (
    <div className="grid grid-cols-3 grid-rows-3 gap-0.5 w-8 h-8">
      {['top-left','top-center','top-right','mid-left','center','mid-right','bottom-left','bottom-center','bottom-right'].map(pos => {
        const active = dots(n).includes(pos.replace('top-center','').replace('bottom-center','').replace('mid-','').trim()) ||
          (pos === 'center' && dots(n).includes('center')) ||
          (pos === 'top-left' && dots(n).includes('top-left')) ||
          (pos === 'top-right' && dots(n).includes('top-right')) ||
          (pos === 'bottom-left' && dots(n).includes('bottom-left')) ||
          (pos === 'bottom-right' && dots(n).includes('bottom-right')) ||
          (pos === 'mid-left' && dots(n).includes('mid-left')) ||
          (pos === 'mid-right' && dots(n).includes('mid-right'));
        return (
          <div key={pos} className="flex items-center justify-center">
            {active && <div className="w-2 h-2 rounded-full bg-gray-800" />}
          </div>
        );
      })}
    </div>
  );

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex flex-col items-center border-2 rounded-xl p-2 transition-all select-none ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105'
      } ${selected ? 'border-[#FFD700] shadow-lg shadow-yellow-500/30 scale-105' : 'border-gray-600'} bg-[#f5f5e8]`}
    >
      <DotGrid n={piece[0]} />
      <div className="w-8 h-0.5 bg-gray-600 my-1" />
      <DotGrid n={piece[1]} />
    </button>
  );
}

export default function PlayDomino() {
  const [allPieces] = useState(generatePieces);
  const [playerHand, setPlayerHand] = useState<Piece[]>(allPieces.slice(0, 7));
  const [aiHand, setAiHand] = useState<Piece[]>(allPieces.slice(7, 14));
  const [board, setBoard] = useState<Piece[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [turn, setTurn] = useState<'player' | 'ai'>('player');
  const [log, setLog] = useState<string[]>(['🎮 Jogo iniciado! Sua vez de jogar.']);
  const [gameOver, setGameOver] = useState<'player' | 'ai' | null>(null);
  const [score, setScore] = useState({ player: 0, ai: 0 });

  function getEnds(): [number, number] {
    if (board.length === 0) return [-1, -1];
    const left = board[0][0];
    const right = board[board.length - 1][1];
    return [left, right];
  }

  function canPlay(piece: Piece): boolean {
    if (board.length === 0) return true;
    const [left, right] = getEnds();
    return piece[0] === left || piece[1] === left || piece[0] === right || piece[1] === right;
  }

  function playPiece(piece: Piece): Piece[] | null {
    if (board.length === 0) {
      return [...board, piece];
    }
    const [left, right] = getEnds();
    if (piece[1] === left) return [[piece[0], piece[1] === left ? left : right], ...board];
    if (piece[0] === left) return [[...board[0]] as Piece, ...board.slice(1)].map((p, i) => i === 0 ? [piece[1], piece[0]] as Piece : p);
    if (piece[0] === right) return [...board, piece];
    if (piece[1] === right) return [...board, [piece[1], piece[0]]];

    // Simpler approach
    if (piece[0] === left || piece[1] === left) {
      const oriented: Piece = piece[1] === left ? piece : [piece[1], piece[0]];
      return [oriented, ...board];
    }
    if (piece[0] === right || piece[1] === right) {
      const oriented: Piece = piece[0] === right ? piece : [piece[1], piece[0]];
      return [...board, oriented];
    }
    return null;
  }

  function handlePlay() {
    if (selected === null || turn !== 'player') return;
    const piece = playerHand[selected];
    if (!canPlay(piece)) {
      setLog(prev => [`❌ Peça [${piece[0]}|${piece[1]}] não encaixa!`, ...prev]);
      return;
    }

    const newBoard = playPiece(piece);
    if (!newBoard) return;

    const newHand = playerHand.filter((_, i) => i !== selected);
    setBoard(newBoard);
    setPlayerHand(newHand);
    setSelected(null);
    setLog(prev => [`🎯 Você jogou [${piece[0]}|${piece[1]}]`, ...prev]);

    if (newHand.length === 0) {
      setGameOver('player');
      setScore(s => ({ ...s, player: s.player + 1 }));
      return;
    }
    setTurn('ai');
  }

  useEffect(() => {
    if (turn === 'ai' && !gameOver) {
      const timer = setTimeout(() => {
        const playable = aiHand.filter(canPlay);
        if (playable.length === 0) {
          setLog(prev => ['🤖 IA passou a vez!', ...prev]);
          setTurn('player');
          return;
        }
        const piece = playable[Math.floor(Math.random() * playable.length)];
        const newBoard = playPiece(piece);
        if (!newBoard) { setTurn('player'); return; }
        const newHand = aiHand.filter(p => p !== piece);
        setBoard(newBoard);
        setAiHand(newHand);
        setLog(prev => [`🤖 IA jogou [${piece[0]}|${piece[1]}]`, ...prev]);
        if (newHand.length === 0) {
          setGameOver('ai');
          setScore(s => ({ ...s, ai: s.ai + 1 }));
          return;
        }
        setTurn('player');
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [turn, gameOver]);

  function restart() {
    const pieces = generatePieces();
    setPlayerHand(pieces.slice(0, 7));
    setAiHand(pieces.slice(7, 14));
    setBoard([]);
    setSelected(null);
    setTurn('player');
    setLog(['🎮 Nova partida! Sua vez de jogar.']);
    setGameOver(null);
  }

  const canPlayAny = playerHand.some(canPlay);

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Link to="/games" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={18} /> Voltar
          </Link>
          <div className="text-center">
            <h1 className="text-2xl font-black text-white">🁣 Dominó — Demo vs IA</h1>
            <p className="text-gray-500 text-sm">Em um duelo real, você jogaria contra outro humano!</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="text-center">
              <div className="text-[#00ff88] font-black text-xl">{score.player}</div>
              <div className="text-gray-500 text-xs">Você</div>
            </div>
            <div className="text-gray-600">–</div>
            <div className="text-center">
              <div className="text-red-400 font-black text-xl">{score.ai}</div>
              <div className="text-gray-500 text-xs">IA</div>
            </div>
          </div>
        </div>

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="bg-[#0d0d15] border border-[#FFD700]/30 rounded-2xl p-10 text-center max-w-sm mx-4">
              <div className="text-6xl mb-4">{gameOver === 'player' ? '🏆' : '💀'}</div>
              <h2 className="text-3xl font-black text-white mb-2">
                {gameOver === 'player' ? 'Você Venceu!' : 'IA Venceu!'}
              </h2>
              <p className="text-gray-400 mb-6">
                {gameOver === 'player'
                  ? 'Excelente jogo! Em um duelo real, você teria ganho o prêmio!'
                  : 'A IA foi melhor dessa vez. Em um duelo real, você perderia o item apostado.'}
              </p>
              <div className="flex flex-col gap-3">
                <button onClick={restart} className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold">
                  Jogar Novamente
                </button>
                <Link to="/create-duel" className="px-6 py-3 rounded-xl border border-[#00ff88]/30 text-[#00ff88] hover:bg-[#00ff88]/10 transition-all">
                  Criar Duelo Real!
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Game Area */}
          <div className="lg:col-span-3 space-y-4">
            {/* AI Hand (hidden) */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-400 text-sm font-medium">🤖 IA — {aiHand.length} peças</span>
                {turn === 'ai' && (
                  <span className="text-[#FFD700] text-xs flex items-center gap-1 animate-pulse">
                    <Zap size={12} /> pensando...
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {aiHand.map((_, i) => (
                  <div key={i} className="w-10 h-16 rounded-lg bg-[#1a3a2a] border-2 border-[#00ff88]/20 flex items-center justify-center text-[#00ff88] text-xs font-bold">
                    ?
                  </div>
                ))}
              </div>
            </div>

            {/* Board */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-green-900/20 to-green-800/10 border border-green-500/20 min-h-[140px]">
              <div className="text-gray-500 text-xs mb-3 font-medium uppercase tracking-wider">Mesa de Jogo</div>
              {board.length === 0 ? (
                <div className="flex items-center justify-center h-20 text-gray-600">
                  Nenhuma peça jogada ainda...
                </div>
              ) : (
                <div className="flex flex-wrap gap-1 items-center">
                  {board.map((piece, i) => (
                    <div key={i} className="flex items-center gap-0.5">
                      <div className="bg-[#f5f5e8] border border-gray-400 rounded px-1 py-0.5 text-gray-800 text-xs font-bold">
                        {piece[0]}|{piece[1]}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {board.length > 0 && (
                <div className="mt-2 text-xs text-gray-500">
                  Extremidades: <span className="text-white font-bold">[{getEnds()[0]}]</span> ←→ <span className="text-white font-bold">[{getEnds()[1]}]</span>
                </div>
              )}
            </div>

            {/* Player Hand */}
            <div className="p-4 rounded-2xl bg-white/5 border border-[#FFD700]/20">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[#FFD700] text-sm font-bold">🎯 Sua mão — {playerHand.length} peças</span>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  turn === 'player' ? 'bg-[#FFD700]/20 text-[#FFD700]' : 'bg-white/5 text-gray-600'
                }`}>
                  {turn === 'player' ? '⚡ Sua vez' : '⏳ Aguarde'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {playerHand.map((piece, i) => (
                  <div key={i} className="relative">
                    <DominoTile
                      piece={piece}
                      onClick={() => setSelected(selected === i ? null : i)}
                      selected={selected === i}
                      disabled={turn !== 'player'}
                    />
                    {!canPlay(piece) && turn === 'player' && (
                      <div className="absolute inset-0 rounded-xl bg-black/30 pointer-events-none" />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handlePlay}
                  disabled={selected === null || turn !== 'player'}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
                >
                  Jogar Peça Selecionada
                </button>
                {!canPlayAny && turn === 'player' && (
                  <button
                    onClick={() => { setLog(prev => ['⏩ Você passou a vez!', ...prev]); setTurn('ai'); }}
                    className="px-6 py-2.5 rounded-xl border border-red-500/30 text-red-400 font-bold text-sm hover:bg-red-500/10 transition-all"
                  >
                    Passar Vez
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Log */}
          <div className="lg:col-span-1">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 h-full">
              <h3 className="text-white font-bold mb-3 text-sm">📋 Log da Partida</h3>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {log.map((entry, i) => (
                  <div key={i} className={`text-xs p-2 rounded-lg ${i === 0 ? 'bg-white/10 text-white' : 'text-gray-500'}`}>
                    {entry}
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/10">
                <button onClick={restart} className="w-full py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-white/20 text-sm transition-all">
                  🔄 Reiniciar
                </button>
                <Link to="/create-duel" className="mt-2 w-full py-2 rounded-xl bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-sm text-center flex items-center justify-center hover:bg-[#FFD700]/20 transition-all">
                  ⚔️ Duelo Real!
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
