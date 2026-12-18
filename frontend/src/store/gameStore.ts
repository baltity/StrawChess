import { create } from 'zustand';
import { Chess, Square } from 'chess.js';

interface GameState {
  chess: Chess;
  mode: 'local' | 'bot' | 'online';
  playerColor: 'w' | 'b';
  flipped: boolean;
  lastMove: { from: Square; to: Square } | null;
  status: string;
  history: string[];
  clocks: { white: number; black: number; active: 'w' | 'b' | null };
  timeControl: { base: number; increment: number };
  theme: string;
  pieceSet: string;
  showLegal: boolean;
  showCoords: boolean;
  botDifficulty: number;
  newGame: (opts?: Partial<GameState>) => void;
  makeMove: (from: Square, to: Square, promotion?: string) => boolean;
  undo: () => void;
  flip: () => void;
  setTheme: (t: string) => void;
  tickClock: () => void;
  resign: () => void;
}

const defaultTC = { base: 300, increment: 0 };

export const useGameStore = create<GameState>((set, get) => ({
  chess: new Chess(),
  mode: 'local',
  playerColor: 'w',
  flipped: false,
  lastMove: null,
  status: 'White to move',
  history: [],
  clocks: { white: 300000, black: 300000, active: 'w' },
  timeControl: defaultTC,
  theme: 'classic',
  pieceSet: 'classic',
  showLegal: true,
  showCoords: true,
  botDifficulty: 2,

  newGame: (opts = {}) => {
    const chess = new Chess();
    const tc = opts.timeControl || get().timeControl;
    set({
      chess,
      lastMove: null,
      status: 'White to move',
      history: [],
      clocks: {
        white: tc.base * 1000,
        black: tc.base * 1000,
        active: 'w'
      },
      ...opts,
      timeControl: tc
    });
  },

  makeMove: (from, to, promotion = 'q') => {
    const { chess, clocks, timeControl } = get();
    const move = chess.move({ from, to, promotion });
    if (!move) return false;

    const newClocks = { ...clocks };
    if (move.color === 'w') {
      newClocks.white += timeControl.increment * 1000;
    } else {
      newClocks.black += timeControl.increment * 1000;
    }
    newClocks.active = chess.turn() as 'w' | 'b';

    let status = chess.turn() === 'w' ? 'White to move' : 'Black to move';
    if (chess.isCheckmate()) status = chess.turn() === 'w' ? 'Black wins by checkmate' : 'White wins by checkmate';
    else if (chess.isStalemate()) status = 'Draw by stalemate';
    else if (chess.isDraw()) status = 'Draw';
    else if (chess.isCheck()) status += ' (check)';

    set({
      chess: new Chess(chess.fen()),
      lastMove: { from, to },
      status,
      history: [...get().history, move.san],
      clocks: newClocks
    });
    return true;
  },

  undo: () => {
    const { chess, history } = get();
    chess.undo();
    set({
      chess: new Chess(chess.fen()),
      history: history.slice(0, -1),
      lastMove: null,
      status: chess.turn() === 'w' ? 'White to move' : 'Black to move'
    });
  },

  flip: () => set(s => ({ flipped: !s.flipped })),

  setTheme: (t) => set({ theme: t }),

  tickClock: () => {
    const { clocks, chess } = get();
    if (!clocks.active || chess.isGameOver()) return;
    const newClocks = { ...clocks };
    if (clocks.active === 'w') {
      newClocks.white = Math.max(0, newClocks.white - 1000);
      if (newClocks.white <= 0) {
        set({ clocks: newClocks, status: 'Black wins on time' });
        return;
      }
    } else {
      newClocks.black = Math.max(0, newClocks.black - 1000);
      if (newClocks.black <= 0) {
        set({ clocks: newClocks, status: 'White wins on time' });
        return;
      }
    }
    set({ clocks: newClocks });
  },

  resign: () => {
    const { chess } = get();
    const winner = chess.turn() === 'w' ? 'Black' : 'White';
    set({ status: `${winner} wins by resignation` });
  }
}));
