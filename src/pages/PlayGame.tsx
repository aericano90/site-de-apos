import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Swords,
  Target,
  Trophy,
} from 'lucide-react';
import { games } from '../data/mockData';
import { GameType } from '../types';
import PlayDomino from './PlayDomino';

type QuizRound = {
  prompt: string;
  context: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

const gameRounds: Record<Exclude<GameType, 'domino'>, QuizRound[]> = {
  chess: [
    {
      prompt: 'Seu rei está exposto. Qual lance mantém a iniciativa?',
      context: 'Tática de xadrez em que você precisa continuar atacando.',
      options: ['Torre para e8+', 'Trocar damas imediatamente', 'Recuar o cavalo', 'Empurrar o peão lateral'],
      correctIndex: 0,
      explanation: 'A pressão com xeque costuma manter a iniciativa e força o adversário a defender.',
    },
    {
      prompt: 'Qual peça controla melhor o centro da partida?',
      context: 'Controle central é um princípio clássico de xadrez.',
      options: ['Bispo ativo na diagonal', 'Peão isolado na borda', 'Cavalo preso na casa inicial', 'Rei avançado sem proteção'],
      correctIndex: 0,
      explanation: 'Peças ativas no centro e nas diagonais valem mais do que movimentos passivos.',
    },
    {
      prompt: 'Quando o oponente perde coordenação, qual a melhor ideia?',
      context: 'Aproveite a desorganização antes que ele se recupere.',
      options: ['Simplificar tudo sem vantagem', 'Abrir a posição e atacar', 'Recuar todas as peças', 'Trocar uma peça aleatória'],
      correctIndex: 1,
      explanation: 'Abrir a posição favorece quem está com as peças melhor colocadas.',
    },
    {
      prompt: 'Você quer aumentar a pressão em um ponto fraco. O que faz?',
      context: 'Concentração de forças vence defesa isolada.',
      options: ['Dobrar peças na coluna aberta', 'Trocar o rei de lado', 'Empurrar todos os peões', 'Ignorar o ponto fraco'],
      correctIndex: 0,
      explanation: 'Dobrar peças em colunas abertas é uma forma clássica de transformar vantagem em ataque.',
    },
  ],
  checkers: [
    {
      prompt: 'Seu adversário deixou uma captura dupla. Qual é a jogada certa?',
      context: 'Em dama, capturas forçadas costumam decidir a partida.',
      options: ['Aproveitar a captura agora', 'Esperar a próxima rodada', 'Mover para a borda sem atacar', 'Trocar peças sem ganho'],
      correctIndex: 0,
      explanation: 'Quando existe captura dupla, ela geralmente transforma a posição a seu favor imediatamente.',
    },
    {
      prompt: 'Qual peça tem mais valor estratégico no final?',
      context: 'No fim de jogo, promoção e mobilidade contam muito.',
      options: ['Peça avançada rumo à dama', 'Peça parada na primeira fileira', 'Peça isolada sem caminho', 'Peça protegida atrás de todas'],
      correctIndex: 0,
      explanation: 'Avançar com segurança e buscar promoção é a forma mais forte de vencer no final.',
    },
    {
      prompt: 'O oponente está preso na defesa. O melhor plano é:',
      context: 'Quem domina espaço precisa converter vantagem.',
      options: ['Manter a pressão e fechar rotas', 'Dar uma peça de graça', 'Recuar e esperar', 'Trocar tudo sem motivo'],
      correctIndex: 0,
      explanation: 'Fechar rotas reduz as respostas do rival e aumenta a chance de ganho material.',
    },
    {
      prompt: 'Qual movimento preserva a vantagem em material?',
      context: 'Uma boa dama não se oferece sem necessidade.',
      options: ['Cortar a diagonal de fuga', 'Entregar uma peça avançada', 'Deixar a captura exposta', 'Mover para a casa mais fraca'],
      correctIndex: 0,
      explanation: 'Em dama, controlar diagonais e travar a fuga do rival mantém o material seguro.',
    },
  ],
  memory: [
    {
      prompt: 'Qual é a melhor abertura para dominar o tabuleiro de memória?',
      context: 'Aqui a leitura visual vale mais que pressa sem foco.',
      options: ['Fixar os pares já revelados', 'Virar cartas aleatórias', 'Ignorar posições anteriores', 'Tentar adivinhar sem observar'],
      correctIndex: 0,
      explanation: 'Memorizar a posição dos pares revelados reduz erros e acelera a vitória.',
    },
    {
      prompt: 'Quando você encontra um par, o que faz para ganhar ritmo?',
      context: 'A disciplina de memória evita perder informação importante.',
      options: ['Marcar mentalmente e continuar', 'Revirar as mesmas cartas', 'Parar de observar o tabuleiro', 'Trocar de estratégia toda hora'],
      correctIndex: 0,
      explanation: 'Criar referência mental dos pares encontrados mantém a consistência da partida.',
    },
    {
      prompt: 'Em um duelo de memória, o que gera mais vantagem?',
      context: 'Velocidade sozinha não vence se não houver retenção.',
      options: ['Observação + lembrança', 'Palpite sem atenção', 'Reação sem padrão', 'Trocas aleatórias'],
      correctIndex: 0,
      explanation: 'Combinar observação e retenção é o núcleo da habilidade em memória.',
    },
    {
      prompt: 'Qual decisão reduz o número de tentativas erradas?',
      context: 'A melhor jogada é a que elimina incerteza.',
      options: ['Revisar o que já foi visto', 'Abrir outra carta sem pensar', 'Ignorar o histórico', 'Misturar o tabuleiro mentalmente'],
      correctIndex: 0,
      explanation: 'Revisar o histórico mental ajuda a converter informação em acerto.',
    },
  ],
  quiz: [
    {
      prompt: 'Qual atitude geralmente vence um quiz rápido?',
      context: 'A rapidez importa, mas sem perder precisão.',
      options: ['Ler as alternativas antes de clicar', 'Responder a primeira opção sempre', 'Escolher pela cor do botão', 'Pular a pergunta'],
      correctIndex: 0,
      explanation: 'Em quiz, leitura rápida e eliminação de alternativas erradas é a estratégia mais estável.',
    },
    {
      prompt: 'O que aumenta sua chance de pontuar mais?',
      context: 'Jogos de conhecimento premiam consistência.',
      options: ['Evitar pressa cega', 'Trocar respostas no acaso', 'Ignorar o contexto', 'Responder sem observar'],
      correctIndex: 0,
      explanation: 'Consistência vence chute aleatório, especialmente em rodadas curtas.',
    },
    {
      prompt: 'Quando a questão é difícil, qual postura ajuda?',
      context: 'Uma boa leitura pode salvar pontos importantes.',
      options: ['Eliminar respostas improváveis', 'Clicar na primeira disponível', 'Cancelar a rodada', 'Aguardar sem analisar'],
      correctIndex: 0,
      explanation: 'Eliminar o que claramente está errado melhora a chance de acerto.',
    },
    {
      prompt: 'Em um duelo de conhecimento, o que vale mais?',
      context: 'A forma de responder é quase tão importante quanto o conteúdo.',
      options: ['Foco e leitura', 'Sorte pura', 'Velocidade sem atenção', 'Desistência antecipada'],
      correctIndex: 0,
      explanation: 'Foco e leitura são as bases de um quiz competitivo dentro da plataforma.',
    },
  ],
  truco: [
    {
      prompt: 'Sua mão está forte e o rival hesita. Qual é o melhor passo?',
      context: 'Blefe bom exige leitura da mesa.',
      options: ['Pedir truco', 'Ficar em silêncio e perder valor', 'Correr sempre', 'Jogar sem intenção'],
      correctIndex: 0,
      explanation: 'Quando a mão é forte, pressionar o adversário força decisão e abre vantagem.',
    },
    {
      prompt: 'O oponente subiu o valor e você sabe que está bem posicionado. O que faz?',
      context: 'Truco também é leitura psicológica.',
      options: ['Aceitar e seguir', 'Sair antes de ver a mão', 'Desistir de qualquer disputa', 'Ignorar a aposta'],
      correctIndex: 0,
      explanation: 'Aceitar quando há vantagem preserva o potencial de ganho máximo.',
    },
    {
      prompt: 'Seu adversário parece nervoso e sem sequência clara. Melhor plano:',
      context: 'Quem lê o comportamento controla o ritmo.',
      options: ['Manter pressão com confiança', 'Jogar de forma passiva', 'Revelar tudo cedo', 'Retirar-se sempre'],
      correctIndex: 0,
      explanation: 'Pressão bem colocada gera erro no oponente e fortalece seu domínio da mesa.',
    },
    {
      prompt: 'Quando a mão é mediana, o que diferencia um bom jogador?',
      context: 'Nem tudo é força bruta; decisão importa.',
      options: ['Saber quando blefar', 'Apostar sem olhar', 'Escolher sempre correr', 'Abandonar a leitura do jogo'],
      correctIndex: 0,
      explanation: 'Blefe controlado é uma função central de truco e um diferencial competitivo.',
    },
  ],
  wordrace: [
    {
      prompt: 'Qual palavra mostra mais velocidade mental?',
      context: 'No duelo de palavras, agilidade e atenção vencem.',
      options: ['Habilidade', 'Passeio', 'Pausa', 'Sombra'],
      correctIndex: 0,
      explanation: 'Palavras ligadas a habilidade e leitura rápida combinam com o ritmo da modalidade.',
    },
    {
      prompt: 'Quando as letras embaralham, o que faz diferença?',
      context: 'Olhar padrões acelera a resposta.',
      options: ['Reconhecer prefixos e sufixos', 'Clicar no escuro', 'Ignorar a ordem', 'Responder qualquer coisa'],
      correctIndex: 0,
      explanation: 'Reconhecer padrões linguísticos ajuda a montar palavras mais rápido.',
    },
    {
      prompt: 'Em um sprint de palavras, qual abordagem é melhor?',
      context: 'Precisão sem travar o fluxo.',
      options: ['Ler, montar e enviar', 'Digitar sem pensar', 'Trocar letras aleatoriamente', 'Parar após a primeira dúvida'],
      correctIndex: 0,
      explanation: 'Combinar leitura e ação reduz erros em partidas curtas.',
    },
    {
      prompt: 'Qual decisão mantém o ritmo competitivo?',
      context: 'A consistência é sua maior arma no jogo.',
      options: ['Pensar rápido e revisar', 'Chutar no impulso', 'Esperar o tempo acabar', 'Copiar qualquer resposta'],
      correctIndex: 0,
      explanation: 'Pensar rápido com revisão mínima é o equilíbrio certo para vencer corridas de palavra.',
    },
  ],
};

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function SkillArena({
  gameId,
  title,
  subtitle,
  scoreClass,
  progressClass,
  rounds,
}: {
  gameId: Exclude<GameType, 'domino'>;
  title: string;
  subtitle: string;
  scoreClass: string;
  progressClass: string;
  rounds: QuizRound[];
}) {
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const round = rounds[currentRound];

  function handleAnswer(optionIndex: number) {
    if (answered || finished) return;
    setSelectedIndex(optionIndex);
    setAnswered(true);
    if (optionIndex === round.correctIndex) {
      setScore((value) => value + 1);
    }
  }

  function handleNext() {
    if (currentRound === rounds.length - 1) {
      setFinished(true);
      return;
    }

    setCurrentRound((value) => value + 1);
    setSelectedIndex(null);
    setAnswered(false);
  }

  function reset() {
    setCurrentRound(0);
    setScore(0);
    setSelectedIndex(null);
    setAnswered(false);
    setFinished(false);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16 px-4">
      <div className="max-w-5xl mx-auto py-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <Link to="/games" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={18} /> Voltar
          </Link>
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs mb-2">
              <Sparkles size={12} className="text-[#FFD700]" />
              Demo jogável dentro da plataforma
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white">{title}</h1>
            <p className="text-gray-500 text-sm">{subtitle}</p>
          </div>
          <div className="text-right">
            <div className={`text-2xl font-black ${scoreClass}`}>{score}/{rounds.length}</div>
            <div className="text-gray-500 text-xs">Pontuação</div>
          </div>
        </div>

        <div className="mb-6 h-2 rounded-full bg-white/10 overflow-hidden">
          <div className={`h-full rounded-full ${progressClass}`} style={{ width: `${((currentRound + (finished ? 1 : 0)) / rounds.length) * 100}%` }} />
        </div>

        <div className="grid lg:grid-cols-[1.6fr_0.8fr] gap-6">
          <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-white/6 to-transparent border border-white/10 shadow-2xl shadow-black/20">
            {finished ? (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">{score >= Math.ceil(rounds.length * 0.75) ? '🏆' : '🎮'}</div>
                <h2 className="text-3xl font-black text-white mb-3">
                  {score >= Math.ceil(rounds.length * 0.75) ? 'Vitória na arena!' : 'Rodada concluída'}
                </h2>
                <p className="text-gray-400 max-w-xl mx-auto mb-8">
                  Você fechou {score} de {rounds.length} desafios em {gameId}. Em um duelo real, essa leitura faz diferença de verdade.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={reset}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
                  >
                    <RefreshCw size={16} />
                    Jogar novamente
                  </button>
                  <Link
                    to="/create-duel"
                    className="px-6 py-3 rounded-xl border border-[#00ff88]/30 text-[#00ff88] hover:bg-[#00ff88]/10 transition-all flex items-center justify-center gap-2"
                  >
                    <Swords size={16} />
                    Criar duelo real
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4 text-sm text-gray-400">
                  <span className="inline-flex items-center gap-2">
                    <Target size={16} className="text-[#FFD700]" />
                    Round {currentRound + 1} de {rounds.length}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Trophy size={16} className="text-[#00ff88]" />
                    {score} acertos
                  </span>
                </div>

                <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-xs uppercase tracking-[0.3em] text-[#FFD700] mb-2">{gameId}</div>
                  <h2 className="text-2xl font-black text-white mb-2">{round.prompt}</h2>
                  <p className="text-gray-400 text-sm leading-relaxed">{round.context}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  {round.options.map((option, index) => {
                    const isCorrect = index === round.correctIndex;
                    const isSelected = selectedIndex === index;
                    const optionState = answered
                      ? isCorrect
                        ? 'border-[#00ff88] bg-[#00ff88]/10 text-white'
                        : isSelected
                          ? 'border-red-500/40 bg-red-500/10 text-white'
                          : 'border-white/10 bg-white/5 text-gray-400'
                      : 'border-white/10 bg-white/5 text-gray-200 hover:border-[#FFD700]/30 hover:bg-[#FFD700]/5';

                    return (
                      <button
                        key={option}
                        onClick={() => handleAnswer(index)}
                        className={`p-4 rounded-2xl border text-left transition-all ${optionState}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${isCorrect && answered ? 'bg-[#00ff88] text-black' : 'bg-white/10 text-gray-300'}`}>
                            {String.fromCharCode(65 + index)}
                          </div>
                          <div>
                            <div className="font-semibold">{option}</div>
                            {answered && isCorrect && (
                              <div className="text-xs text-[#00ff88] mt-1 flex items-center gap-1">
                                <CheckCircle2 size={12} /> Melhor escolha
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-2 text-sm font-semibold mb-2">
                      {selectedIndex === round.correctIndex ? (
                        <span className="text-[#00ff88] flex items-center gap-2"><CheckCircle2 size={16} /> Acertou</span>
                      ) : (
                        <span className="text-red-400 flex items-center gap-2">❌ Errou</span>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">{round.explanation}</p>
                    <div className="mt-4 flex justify-end">
                      <button
                        onClick={handleNext}
                        className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
                      >
                        {currentRound === rounds.length - 1 ? 'Finalizar partida' : 'Próxima rodada'}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="space-y-6">
            <div className="p-5 rounded-3xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={18} className="text-[#FFD700]" />
                <h3 className="text-white font-bold">O que esse modo treina</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {gameId === 'chess' && 'Leitura tática, controle central e conversão de vantagem.'}
                {gameId === 'checkers' && 'Capturas forçadas, avanço e domínio de diagonais.'}
                {gameId === 'memory' && 'Retenção visual, observação e sequência de pares.'}
                {gameId === 'quiz' && 'Velocidade de leitura e eliminação de respostas erradas.'}
                {gameId === 'truco' && 'Blefe, leitura de mesa e decisão sob pressão.'}
                {gameId === 'wordrace' && 'Reconhecimento de padrões e resposta rápida.'}
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-gradient-to-br from-[#FFD700]/10 to-[#00ff88]/5 border border-[#FFD700]/20">
              <div className="text-sm uppercase tracking-[0.3em] text-[#FFD700] mb-3">Modo competitivo</div>
              <div className="text-white font-bold text-lg mb-2">Transforme esse treino em duelo real</div>
              <p className="text-gray-400 text-sm mb-4">
                Use a demo para aquecer e depois publique um duelo no lobby com o mesmo jogo escolhido.
              </p>
              <Link
                to="/create-duel"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
              >
                <Swords size={16} />
                Criar duelo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MemoryArena() {
  const deckSymbols = ['🧠', '⚡', '🎯', '🏆', '🎮', '🃏'];

  function buildDeck() {
    return shuffle(
      deckSymbols
        .flatMap((symbol) => [symbol, symbol])
        .map((symbol, index) => ({ id: index, symbol, flipped: false, matched: false }))
    );
  }

  const [deck, setDeck] = useState(buildDeck);
  const [firstPick, setFirstPick] = useState<number | null>(null);
  const [secondPick, setSecondPick] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (matches === deckSymbols.length) {
      setFinished(true);
    }
  }, [matches]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function resetMemory() {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    setDeck(buildDeck());
    setFirstPick(null);
    setSecondPick(null);
    setMoves(0);
    setMatches(0);
    setLocked(false);
    setFinished(false);
  }

  function handlePick(index: number) {
    if (locked || finished) return;

    setDeck((current) => current.map((card, cardIndex) => (cardIndex === index ? { ...card, flipped: true } : card)));

    if (firstPick === null) {
      setFirstPick(index);
      return;
    }

    if (firstPick === index) return;

    setSecondPick(index);
    setLocked(true);
    setMoves((value) => value + 1);

    const firstCard = deck[firstPick];
    const secondCard = deck[index];

    timeoutRef.current = window.setTimeout(() => {
      if (firstCard.symbol === secondCard.symbol) {
        setDeck((current) =>
          current.map((card, cardIndex) =>
            cardIndex === firstPick || cardIndex === index ? { ...card, matched: true } : card
          )
        );
        setMatches((value) => value + 1);
      } else {
        setDeck((current) =>
          current.map((card, cardIndex) =>
            cardIndex === firstPick || cardIndex === index ? { ...card, flipped: false } : card
          )
        );
      }

      setFirstPick(null);
      setSecondPick(null);
      setLocked(false);
    }, 650);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16 px-4">
      <div className="max-w-5xl mx-auto py-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <Link to="/games" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={18} /> Voltar
          </Link>
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs mb-2">
              <Sparkles size={12} className="text-[#FFD700]" />
              Jogo completo dentro da plataforma
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white">🃏 Memória — Match 1x1</h1>
            <p className="text-gray-500 text-sm">Encontre todos os pares antes de esgotar suas tentativas.</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-[#00ff88]">{matches}/{deckSymbols.length}</div>
            <div className="text-gray-500 text-xs">Pares</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.6fr_0.8fr] gap-6">
          <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-white/6 to-transparent border border-white/10">
            {finished ? (
              <div className="text-center py-10">
                <div className="text-6xl mb-4">🏆</div>
                <h2 className="text-3xl font-black text-white mb-3">Você completou a memória!</h2>
                <p className="text-gray-400 max-w-xl mx-auto mb-8">
                  {moves} movimentos, {matches} pares e bastante leitura visual. Agora use esse ritmo em um duelo real.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={resetMemory}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold flex items-center justify-center gap-2"
                  >
                    <RefreshCw size={16} />
                    Jogar novamente
                  </button>
                  <Link
                    to="/create-duel"
                    className="px-6 py-3 rounded-xl border border-[#00ff88]/30 text-[#00ff88] hover:bg-[#00ff88]/10 transition-all flex items-center justify-center gap-2"
                  >
                    <Swords size={16} />
                    Criar duelo real
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4 text-sm text-gray-400">
                  <span>Movimentos: <strong className="text-white">{moves}</strong></span>
                  <span>{locked ? 'Analisando par...' : 'Selecione duas cartas'}</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {deck.map((card, index) => (
                    <button
                      key={card.id}
                      onClick={() => handlePick(index)}
                      className={`aspect-square rounded-2xl border transition-all flex items-center justify-center text-3xl font-black ${
                        card.matched
                          ? 'bg-[#00ff88]/15 border-[#00ff88]/30 text-[#00ff88]'
                          : card.flipped
                            ? 'bg-[#FFD700]/15 border-[#FFD700]/30 text-white'
                            : 'bg-white/5 border-white/10 text-gray-600 hover:border-[#FFD700]/30 hover:bg-[#FFD700]/5'
                      }`}
                    >
                      {card.flipped || card.matched ? card.symbol : '?'}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="space-y-6">
            <div className="p-5 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-white font-bold mb-3">Como ganhar</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Memorize a posição das cartas, encontre pares com menos movimentos e transforme percepção em vantagem.
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-gradient-to-br from-[#FFD700]/10 to-[#00ff88]/5 border border-[#FFD700]/20">
              <div className="text-sm uppercase tracking-[0.3em] text-[#FFD700] mb-3">Próximo passo</div>
              <div className="text-white font-bold text-lg mb-2">Leve esse treino para o lobby</div>
              <p className="text-gray-400 text-sm mb-4">
                Publique um duelo de memória e desafie outro jogador no mesmo jogo.
              </p>
              <Link
                to="/create-duel"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold"
              >
                <Swords size={16} />
                Criar duelo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PlayGame() {
  const { gameId } = useParams<{ gameId: string }>();
  const game = games.find((item) => item.id === gameId);

  if (gameId === 'domino') {
    return <PlayDomino />;
  }

  if (!game || !gameId) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] pt-16 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-6">🎮</div>
          <h1 className="text-3xl font-black text-white mb-3">Jogo não encontrado</h1>
          <p className="text-gray-400 mb-8">
            Escolha um dos jogos disponíveis na plataforma para entrar em uma demo jogável.
          </p>
          <Link
            to="/games"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
          >
            <ArrowLeft size={16} />
            Voltar aos jogos
          </Link>
        </div>
      </div>
    );
  }

  if (gameId === 'memory') {
    return <MemoryArena />;
  }

  if (gameId === 'quiz') {
    return (
      <SkillArena
        gameId="quiz"
        title={`${game.icon} ${game.name} — Quiz Arena`}
        subtitle="Leia rápido, elimine alternativas erradas e converta conhecimento em pontos."
        scoreClass="text-[#FFD700]"
        progressClass="bg-gradient-to-r from-[#FFD700] to-[#ff8c00]"
        rounds={gameRounds.quiz}
      />
    );
  }

  if (gameId === 'chess') {
    return (
      <SkillArena
        gameId="chess"
        title={`${game.icon} ${game.name} — Tática`}
        subtitle="Leia o tabuleiro, pressione o ponto fraco e mantenha a iniciativa."
        scoreClass="text-[#00ff88]"
        progressClass="bg-gradient-to-r from-[#00ff88] to-[#FFD700]"
        rounds={gameRounds.chess}
      />
    );
  }

  if (gameId === 'checkers') {
    return (
      <SkillArena
        gameId="checkers"
        title={`${game.icon} ${game.name} — Arena`}
        subtitle="Capture, avance e feche rotas até converter a vantagem."
        scoreClass="text-[#FFD700]"
        progressClass="bg-gradient-to-r from-[#FFD700] to-[#00ff88]"
        rounds={gameRounds.checkers}
      />
    );
  }

  if (gameId === 'truco') {
    return (
      <SkillArena
        gameId="truco"
        title={`${game.icon} ${game.name} — Mesa de Blefe`}
        subtitle="Leia a mesa, pressione no momento certo e jogue com confiança."
        scoreClass="text-[#00ff88]"
        progressClass="bg-gradient-to-r from-[#00ff88] to-[#ff8c00]"
        rounds={gameRounds.truco}
      />
    );
  }

  if (gameId === 'wordrace') {
    return (
      <SkillArena
        gameId="wordrace"
        title={`${game.icon} ${game.name} — Sprint`}
        subtitle="Reconheça padrões, responda rápido e vença na leitura de palavras."
        scoreClass="text-[#FFD700]"
        progressClass="bg-gradient-to-r from-[#FFD700] to-[#00ff88]"
        rounds={gameRounds.wordrace}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-6">{game.icon}</div>
        <h1 className="text-3xl font-black text-white mb-3">{game.name}</h1>
        <p className="text-gray-400 mb-8">
          A demo deste jogo ainda não foi ativada.
        </p>
        <div className="space-y-3">
          <Link
            to="/create-duel"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
          >
            ⚔️ Criar Duelo Real
          </Link>
          <Link
            to="/games"
            className="w-full py-3 rounded-xl border border-white/10 text-gray-500 flex items-center justify-center gap-2 hover:text-gray-300 transition-all"
          >
            <ArrowLeft size={16} />
            Voltar aos Jogos
          </Link>
        </div>
      </div>
    </div>
  );
}