const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, '../../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const GAMES_FILE = path.join(DATA_DIR, 'games.json');
const FRIENDS_FILE = path.join(DATA_DIR, 'friends.json');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJSON(file, defaultVal = []) {
  ensureDir();
  try {
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
  } catch (e) {
    console.error('Read error', file, e.message);
  }
  return defaultVal;
}

function writeJSON(file, data) {
  ensureDir();
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// Users
function getUsers() {
  return readJSON(USERS_FILE, []);
}

function saveUsers(users) {
  writeJSON(USERS_FILE, users);
}

function findUserByUsername(username) {
  return getUsers().find(u => u.username.toLowerCase() === username.toLowerCase());
}

function findUserByEmail(email) {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
}

function findUserById(id) {
  return getUsers().find(u => u.id === id);
}

function createUser({ username, email, passwordHash }) {
  const users = getUsers();
  if (findUserByUsername(username) || findUserByEmail(email)) {
    return null;
  }
  const user = {
    id: uuidv4(),
    username,
    email,
    passwordHash,
    bio: '',
    avatar: null,
    createdAt: new Date().toISOString(),
    ratings: {
      bullet: 1200,
      blitz: 1200,
      rapid: 1200,
      classical: 1200
    },
    stats: {
      gamesPlayed: 0,
      wins: 0,
      losses: 0,
      draws: 0
    },
    preferences: {
      boardTheme: 'classic',
      pieceSet: 'classic',
      showCoordinates: true,
      showLegalMoves: true,
      soundEnabled: true,
      animationEnabled: true,
      boardOrientation: 'white'
    }
  };
  users.push(user);
  saveUsers(users);
  return user;
}

function updateUser(id, updates) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...updates, id };
  // protect sensitive
  delete users[idx].passwordHash;
  if (updates.passwordHash) users[idx].passwordHash = updates.passwordHash;
  saveUsers(users);
  return users[idx];
}

// Games
function getGames() {
  return readJSON(GAMES_FILE, []);
}

function saveGames(games) {
  writeJSON(GAMES_FILE, games);
}

function createGameRecord(game) {
  const games = getGames();
  const record = {
    id: game.id || uuidv4(),
    white: game.white,
    black: game.black,
    result: game.result, // '1-0', '0-1', '1/2-1/2', '*'
    pgn: game.pgn || '',
    timeControl: game.timeControl,
    rated: game.rated || false,
    createdAt: game.createdAt || new Date().toISOString(),
    endedAt: game.endedAt || new Date().toISOString(),
    moves: game.moves || []
  };
  games.unshift(record);
  // keep last 5000
  if (games.length > 5000) games.length = 5000;
  saveGames(games);
  return record;
}

function getUserGames(userId, limit = 20) {
  return getGames()
    .filter(g => (g.white && g.white.id === userId) || (g.black && g.black.id === userId))
    .slice(0, limit);
}

// Friends
function getFriendsData() {
  return readJSON(FRIENDS_FILE, { friendships: [], requests: [] });
}

function saveFriendsData(data) {
  writeJSON(FRIENDS_FILE, data);
}

module.exports = {
  getUsers,
  saveUsers,
  findUserByUsername,
  findUserByEmail,
  findUserById,
  createUser,
  updateUser,
  getGames,
  saveGames,
  createGameRecord,
  getUserGames,
  getFriendsData,
  saveFriendsData
};
