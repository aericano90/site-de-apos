export interface User {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  wins: number;
  losses: number;
  badges: string[];
  reputation: number;
}

export interface Duel {
  id: string;
  creator: User;
  game: GameType;
  stake: Stake;
  status: 'open' | 'active' | 'finished' | 'disputed';
  createdAt: Date;
  opponent?: User;
  winner?: User;
}

export interface Stake {
  description: string;
  estimatedValue: string;
  image?: string;
}

export type GameType = 'domino' | 'chess' | 'checkers' | 'memory' | 'quiz' | 'truco' | 'wordrace';

export interface Game {
  id: GameType;
  name: string;
  description: string;
  icon: string;
  players: number;
  avgDuration: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  category: 'Estratégia' | 'Memória' | 'Conhecimento' | 'Cartas';
}
