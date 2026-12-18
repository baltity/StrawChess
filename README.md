# Craby Chess

A modern, production-oriented chess platform.

**Domain target:** https://chess.craby.site

## Features Implemented

### Chess Engine
- Full rules via chess.js: legal moves, check, checkmate, stalemate, castling, en passant, promotion, draws (threefold, fifty-move, insufficient material)

### Play Modes
- **Local 1v1** (pass and play)
- **vs Computer** with 5 difficulty levels (heuristic evaluation preferring captures/checks/center)
- **Online multiplayer** backend with Socket.io (create/join/matchmaking, clocks, draw/resign, chat)

### Board Customization
- 6 board themes: Classic, Ocean, Forest, Midnight, Rose, Sand
- Coordinates & legal move indicators toggleable
- Flip board

### Clocks
- Working dual clocks with increment
- Time forfeit detection

### Authentication (Backend)
- Register / Login with bcrypt password hashing
- JWT sessions
- Profile & preferences storage
- Elo-style ratings (Bullet/Blitz/Rapid/Classical)

### UI
- Dark navy / charcoal theme with gold accents
- Ivory board defaults
- Responsive layout
- Smooth status and move list

## Project Structure

```
craby-chess/
├── backend/          # Node.js + Express + Socket.io
│   ├── src/
│   │   ├── index.js
│   │   ├── db/store.js
│   │   ├── middleware/auth.js
│   │   ├── routes/auth.js
│   │   └── services/gameManager.js
│   └── data/         # JSON persistence (users, games)
├── frontend/         # React + TypeScript + Vite + Tailwind
│   └── src/
│       ├── components/ChessBoard.tsx
│       ├── store/gameStore.ts
│       ├── lib/chessUtils.ts
│       └── App.tsx
└── README.md
```

## Quick Start

### Backend
```bash
cd backend
npm install
npm start
# runs on http://localhost:3001
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# runs on http://localhost:5173 (proxies API to backend)
```

### Environment
```bash
# backend
JWT_SECRET=your-strong-secret
PORT=3001
FRONTEND_URL=http://localhost:5173
```

## Production Notes

- Replace JSON file store with PostgreSQL (Prisma recommended) for multi-instance.
- Use Redis for Socket.io adapter in multi-server setups.
- Serve frontend build from backend or Cloudflare Pages / similar.
- Stockfish WASM can be added client-side for stronger analysis/bots (download from official builds).
- Add rate limiting (express-rate-limit) and helmet for production.

## What is fully working vs planned extensions

**Working now:**
- Local & bot play with correct rules and clocks
- Board themes & customization
- Backend auth + game rooms + real-time moves
- Move history, resign, take-back (local)

**Extensions to complete for full production:**
- Full friend system & leaderboards UI
- Puzzle mode
- PGN import/export UI
- Stockfish analysis bar
- PWA manifest
- Password reset email flow
- Advanced anti-cheat / reconnection resilience

The foundation is solid and rules-correct. Extend from here.

## License
MIT
