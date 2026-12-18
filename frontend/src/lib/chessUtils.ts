import { Chess, Square, Move } from 'chess.js';

export type BoardTheme = {
  light: string;
  dark: string;
  border: string;
  highlight: string;
  legal: string;
  lastMove: string;
};

export const BOARD_THEMES: Record<string, BoardTheme> = {
  classic: {
    light: '#f0d9b5',
    dark: '#b58863',
    border: '#5d4037',
    highlight: 'rgba(255, 255, 0, 0.4)',
    legal: 'rgba(0, 0, 0, 0.15)',
    lastMove: 'rgba(155, 199, 0, 0.4)'
  },
  ocean: {
    light: '#c6d6e8',
    dark: '#4a7c9b',
    border: '#1e3a5f',
    highlight: 'rgba(100, 200, 255, 0.4)',
    legal: 'rgba(0, 0, 0, 0.15)',
    lastMove: 'rgba(0, 180, 255, 0.35)'
  },
  forest: {
    light: '#e8e0c8',
    dark: '#5a7a4a',
    border: '#2d4a2d',
    highlight: 'rgba(180, 255, 100, 0.4)',
    legal: 'rgba(0, 0, 0, 0.15)',
    lastMove: 'rgba(100, 200, 50, 0.4)'
  },
  midnight: {
    light: '#4a5568',
    dark: '#1a202c',
    border: '#0d1117',
    highlight: 'rgba(147, 197, 253, 0.35)',
    legal: 'rgba(255, 255, 255, 0.12)',
    lastMove: 'rgba(99, 102, 241, 0.4)'
  },
  rose: {
    light: '#f5e0e8',
    dark: '#9b6b7d',
    border: '#5c3a45',
    highlight: 'rgba(244, 114, 182, 0.35)',
    legal: 'rgba(0, 0, 0, 0.12)',
    lastMove: 'rgba(236, 72, 153, 0.35)'
  },
  sand: {
    light: '#f5e6c8',
    dark: '#c4a574',
    border: '#8b6914',
    highlight: 'rgba(251, 191, 36, 0.4)',
    legal: 'rgba(0, 0, 0, 0.12)',
    lastMove: 'rgba(217, 119, 6, 0.35)'
  }
};

export const PIECE_UNICODE: Record<string, string> = {
  wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
  bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟'
};

export function squareToCoords(sq: Square, flipped: boolean): { row: number; col: number } {
  const file = sq.charCodeAt(0) - 97;
  const rank = parseInt(sq[1], 10) - 1;
  if (flipped) {
    return { row: rank, col: 7 - file };
  }
  return { row: 7 - rank, col: file };
}

export function coordsToSquare(row: number, col: number, flipped: boolean): Square {
  let file: number, rank: number;
  if (flipped) {
    file = 7 - col;
    rank = row;
  } else {
    file = col;
    rank = 7 - row;
  }
  return (String.fromCharCode(97 + file) + (rank + 1)) as Square;
}

export function getLegalMoves(chess: Chess, from: Square): Square[] {
  return chess.moves({ square: from, verbose: true }).map((m: Move) => m.to);
}
