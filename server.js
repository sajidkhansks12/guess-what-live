const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
const PORT = process.env.PORT || 3000;

const fs = require('fs');
// Serve the game from public/, or from the project root if a phone upload
// flattened the folder structure (common with GitHub's mobile uploader).
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
  const inPublic = path.join(__dirname, 'public', 'index.html');
  const inRoot = path.join(__dirname, 'index.html');
  res.sendFile(fs.existsSync(inPublic) ? inPublic : inRoot);
});
app.get('/healthz', (req, res) => res.json({ ok: true, rooms: rooms.size }));

const WORD_PACKS = {
  classic: {
    easy: ["apple", "banana", "house", "car", "tree", "fish", "bird", "cat", "dog", "sun", "moon", "star", "book", "chair", "table", "phone", "boat", "flower", "key", "door", "window", "hat", "shoe", "ball", "kite", "egg", "cake", "bus", "rain", "snow", "fire", "milk", "bread", "hand", "eye", "nose", "foot", "baby", "king", "queen", "heart", "gift", "smile", "clock", "cup", "bed", "box", "bag", "map", "ring"],
    medium: ["bicycle", "train", "airplane", "mountain", "river", "bridge", "castle", "guitar", "piano", "camera", "snowman", "rainbow", "butterfly", "elephant", "giraffe", "penguin", "turtle", "spider", "monkey", "ice cream", "umbrella", "glasses", "toothbrush", "scissors", "balloon", "candle", "crown", "diamond", "rocket", "robot", "ghost", "pirate", "wizard", "dragon", "tent", "campfire", "beach", "island", "volcano", "tractor", "helicopter", "skateboard", "football", "basketball", "tennis", "swimming", "dancing", "singing", "sleeping", "fishing", "cooking"],
    hard: ["computer", "lighthouse", "windmill", "submarine", "mermaid", "superhero", "waterfall", "telescope", "microscope", "binoculars", "compass", "backpack", "suitcase", "passport", "orchestra", "violin", "trumpet", "saxophone", "drum kit", "chessboard", "roller coaster", "ferris wheel", "hot air balloon", "parachute", "astronaut", "satellite", "dinosaur", "earthquake", "tornado", "hurricane", "lightning", "thunderstorm", "snowflake", "glacier", "desert island", "treasure map", "pirate ship", "haunted house", "treehouse", "suspension bridge", "skyscraper", "cathedral", "pyramid", "statue of liberty", "eiffel tower", "great wall", "taj mahal", "wind turbine", "solar panel", "fire truck"],
  },
  animals: {
    easy: ["cat", "dog", "fish", "bird", "duck", "cow", "horse", "pig", "goat", "sheep", "frog", "snake", "bear", "lion", "tiger", "monkey", "rabbit", "mouse", "bee", "ant", "snail", "crab", "fox", "deer", "camel", "donkey", "chicken", "parrot", "panda", "koala", "zebra", "owl", "eagle", "shark", "whale", "turtle", "spider", "butterfly", "penguin", "giraffe"],
    medium: ["elephant", "kangaroo", "crocodile", "dolphin", "squirrel", "wolf", "cheetah", "leopard", "gorilla", "buffalo", "hedgehog", "raccoon", "otter", "seal", "walrus", "reindeer", "moose", "hamster", "peacock", "lobster", "beaver", "skunk", "bat", "rat", "rhino", "alligator", "polar bear", "chimpanzee", "orangutan", "sloth", "armadillo", "porcupine", "meerkat", "lemur", "hyena", "jackal", "lynx", "panther", "jaguar", "ostrich"],
    hard: ["hippopotamus", "platypus", "axolotl", "chameleon", "pangolin", "narwhal", "beluga", "manatee", "quokka", "wombat", "echidna", "kiwi", "puffin", "toucan", "macaw", "vulture", "falcon", "pelican", "stork", "heron", "mantis", "grasshopper", "caterpillar", "dragonfly", "ladybug", "scorpion", "tarantula", "squid", "starfish", "sea urchin", "clownfish", "angelfish", "hammerhead shark", "stingray", "eel", "piranha", "chinchilla", "ferret", "mongoose", "octopus"],
  },
  food: {
    easy: ["pizza", "burger", "cake", "egg", "cheese", "bread", "milk", "coffee", "tea", "juice", "apple", "banana", "orange", "mango", "lemon", "carrot", "potato", "tomato", "onion", "soup", "salad", "pasta", "noodles", "sandwich", "taco", "donut", "candy", "cookie", "pie", "rice", "chicken", "fish fry", "hot dog", "ice cream", "popcorn", "chocolate", "curry", "kebab", "samosa", "biscuit"],
    medium: ["biryani", "sushi", "burrito", "steak", "cupcake", "pancake", "waffle", "lollipop", "grapes", "watermelon", "pineapple", "strawberry", "garlic", "chili", "butter", "soda", "brownie", "muffin", "croissant", "pretzel", "bagel", "omelette", "dumpling", "ramen", "salmon", "shrimp", "crab", "lobster", "french fries", "fried chicken", "milkshake", "smoothie", "pudding", "custard", "jelly", "peanut", "almond", "cashew", "coconut", "avocado"],
    hard: ["spaghetti", "lasagna", "risotto", "paella", "guacamole", "hummus", "falafel", "shawarma", "quesadilla", "enchilada", "cheesecake", "tiramisu", "macaron", "eclair", "fondue", "gnocchi", "bruschetta", "ceviche", "sashimi", "tempura", "kimchi", "bibimbap", "pad thai", "tom yum", "laksa", "rendang", "satay", "baklava", "churros", "pavlova", "meringue", "apple crumble", "bread pudding", "rice pudding", "custard tart", "mushroom soup", "chicken wings", "grilled cheese", "peanut butter", "cotton candy"],
  },
  bangla: {
    easy: ["rickshaw", "samosa", "fuchka", "mishti", "sari", "lungi", "dhaka", "boat", "mango", "lychee", "coconut", "bamboo", "kite", "eid", "cricket", "football", "carrom", "ludo", "cha", "singara", "pitha", "rain", "umbrella", "bus", "train", "ferry", "village", "pond", "mosque", "temple", "school", "bazaar", "farmer", "fisherman", "pottery", "ilish", "jhalmuri", "panjabi", "jamuna", "launch", "palm tree", "ceiling fan", "tea garden", "clay pot", "betel leaf"],
    medium: ["biryani", "monsoon", "rosogolla", "cox bazar", "sundarbans", "padma river", "paddy field", "jackfruit", "banana leaf", "kite festival", "durga puja", "load shedding", "traffic jam", "hawkers", "rickshaw puller", "weaver", "nakshi kantha", "terracotta", "gamcha", "topi", "salwar kameez", "kurta", "mustard oil", "turmeric", "brinjal", "pumpkin", "bottle gourd", "date palm", "sugarcane", "jute", "norwester", "haor", "beel", "char land", "embankment", "cyclone shelter", "shital pati", "betel nut", "monsoon rain", "river boat", "tea stall", "bamboo bridge", "clay oven", "fish market", "mango orchard"],
    hard: ["royal bengal tiger", "pohela boishakh", "jamdani", "muslin", "saint martin", "mangrove forest", "river erosion", "floodplain", "baul singer", "ektara", "dotara", "harmonium", "tabla", "alpana", "mehndi", "gaye holud", "ahsan manzil", "lalbagh fort", "jatiya sangsad", "shaheed minar", "aparajeyo bangla", "curzon hall", "dhakeshwari temple", "star mosque", "sixty dome mosque", "paharpur", "mahasthangarh", "mainamati", "kuakata", "sajek valley", "bandarban", "rangamati", "kaptai lake", "jaflong", "ratargul", "tanguar haor", "hakaluki haor", "lawachara", "nafakhum", "boga lake", "keokradong", "chera dwip", "teknaf", "inani beach", "himchari", "patenga", "sadarghat"],
  },
};
const DIFFICULTIES = ['easy', 'medium', 'hard', 'mixed'];
// Words for a pack + difficulty. 'mixed' (default) = every word in the
// pack, exactly the old behaviour. Bangla Mix works at every level.
function packWords(wordPack, difficulty) {
  const pack = WORD_PACKS[wordPack] || WORD_PACKS.classic;
  if (difficulty === 'easy' || difficulty === 'medium' || difficulty === 'hard')
    return pack[difficulty];
  return [...pack.easy, ...pack.medium, ...pack.hard];
}

const rooms = new Map();
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
// Reload / brief network drop grace: the player slot, host role and the
// drawer's turn are held this long before host transfer / turn end.
const RECONNECT_GRACE_MS = Math.min(120000, Math.max(1000,
  parseInt(process.env.RECONNECT_GRACE_MS) || 45000));

function makeCode() {
  let code;
  do { code = Array.from({length:6}, () => CODE_CHARS[Math.floor(Math.random()*CODE_CHARS.length)]).join(''); }
  while (rooms.has(code));
  return code;
}
function cleanName(n) { return String(n || 'Player').trim().slice(0, 16) || 'Player'; }
function cleanColor(c) { return /^#[0-9a-fA-F]{6}$/.test(c || '') ? c : '#e63946'; }
// Avatar config: small whitelisted indexes only — never raw client HTML/CSS.
// Counts must match the builder option sets in index.html.
const AVATAR_BODY_COLORS = ['#e63946','#f4841c','#ffd166','#06d6a0','#2a9d8f','#4361ee','#7209b7','#ef476f','#ff8fab','#8d6e63','#adb5bd','#222222','#f1c27d','#e0ac69'];
const AVATAR_LIMITS = { body: AVATAR_BODY_COLORS.length, face: 8, glasses: 7, hat: 8 };
function cleanAvatar(a, fallbackColor) {
  const idx = (v, max, dflt) => (Number.isInteger(v) && v >= 0 && v < max) ? v : dflt;
  const bodyFromColor = Math.max(0, AVATAR_BODY_COLORS.indexOf(cleanColor(fallbackColor)));
  if (!a || typeof a !== 'object' || Array.isArray(a))
    return { body: bodyFromColor, face: 0, glasses: 0, hat: 0 };
  return {
    body: idx(a.body, AVATAR_LIMITS.body, bodyFromColor),
    face: idx(a.face, AVATAR_LIMITS.face, 0),
    glasses: idx(a.glasses, AVATAR_LIMITS.glasses, 0),
    hat: idx(a.hat, AVATAR_LIMITS.hat, 0)
  };
}
function norm(s) { return String(s||'').toLowerCase().trim().replace(/\s+/g,' '); }
// space-insensitive form, so "ice cream", "ice  cream" and "icecream" all match
function normLoose(s) { return norm(s).replace(/ /g,''); }
function isCorrectGuess(guess, word) { return !!word && normLoose(guess) === normLoose(word); }
function levenshtein(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>1)return 9;const d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);for(let j=0;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];}

function newRoom(code, settings) {
  return {
    code, hostToken: null, players: [], // {token,name,color,avatar,score,connected,socketId}
    settings: sanitizeSettings(settings),
    phase: 'lobby', round: 1, turnIdx: 0, drawerToken: null,
    word: null, choices: [], guessed: new Set(), ops: [],
    deadline: null, startedAt: null, timer: null, usedWords: new Set(),
    lastReveal: null, emptySince: null, chatLog: [],
    hostGraceTimer: null, drawerGraceTimer: null,
    pausedAt: null, pausedRemaining: null
  };
}
function sanitizeSettings(s = {}) {
  // hints: max letter hints revealed per turn — 'auto' (default, classic
  // behaviour) or a whitelisted cap of 0/1/2/3/5.
  const hints = [0,1,2,3,5].includes(parseInt(s.hints)) && String(s.hints).trim() !== 'auto'
    ? parseInt(s.hints) : 'auto';
  return {
    rounds: Math.min(5, Math.max(1, parseInt(s.rounds) || 3)),
    drawTime: Math.min(180, Math.max(10, parseInt(s.drawTime) || 80)),
    wordPack: WORD_PACKS[s.wordPack] ? s.wordPack : 'classic',
    difficulty: DIFFICULTIES.includes(s.difficulty) ? s.difficulty : 'mixed',
    hints
  };
}
function playerByToken(room, token) { return room.players.find(p => p.token === token); }
// Pop the last drawing action from an op list and return a representative op.
// A stroke is many segment ops sharing one sid — they all go together.
// A clear marker / fill / shape / legacy op without sid goes alone.
function removeLastAction(ops) {
  if (!ops.length) return null;
  const last = ops[ops.length - 1];
  if (last.type === 'clear' || !last.sid) return ops.pop();
  let removed = null;
  while (ops.length && ops[ops.length - 1].sid === last.sid) removed = ops.pop();
  return removed;
}
function connectedPlayers(room) { return room.players.filter(p => p.connected); }
function withinGrace(p, now = Date.now()) {
  return !!p && !p.connected && !!p.disconnectedAt && now - p.disconnectedAt < RECONNECT_GRACE_MS;
}
// Guessers who could still guess: connected, or briefly disconnected
// (reload) inside the grace window.
function pendingGuessers(room, now = Date.now()) {
  return room.players.filter(p => p.token !== room.drawerToken && !room.guessed.has(p.token) &&
    (p.connected || withinGrace(p, now)));
}
function clearGraceTimers(room) {
  if (room.hostGraceTimer) clearTimeout(room.hostGraceTimer);
  if (room.drawerGraceTimer) clearTimeout(room.drawerGraceTimer);
  room.hostGraceTimer = null; room.drawerGraceTimer = null;
}
function scheduleHostTransfer(room, token) {
  if (room.hostGraceTimer) clearTimeout(room.hostGraceTimer);
  room.hostGraceTimer = setTimeout(() => {
    room.hostGraceTimer = null;
    if (!rooms.has(room.code) || room.hostToken !== token) return;
    const host = playerByToken(room, token);
    if (host && host.connected) return; // came back in time
    const next = connectedPlayers(room)[0];
    if (next) {
      room.hostToken = next.token;
      systemChat(room, `${next.name} is now the host.`);
      broadcast(room);
    }
    // No one connected: keep the host slot so a returning host regains it.
  }, RECONNECT_GRACE_MS);
  if (room.hostGraceTimer.unref) room.hostGraceTimer.unref();
}
function scheduleDrawerEnd(room, token) {
  if (room.drawerGraceTimer) clearTimeout(room.drawerGraceTimer);
  room.drawerGraceTimer = setTimeout(() => {
    room.drawerGraceTimer = null;
    if (!rooms.has(room.code) || room.drawerToken !== token) return;
    const drawer = playerByToken(room, token);
    if (drawer && drawer.connected) return; // came back in time
    if (room.phase === 'drawing' || room.phase === 'choosing') endTurn(room, 'drawer-left');
  }, RECONNECT_GRACE_MS);
  if (room.drawerGraceTimer.unref) room.drawerGraceTimer.unref();
}

function maskedWord(room) {
  if (!room.word) return '';
  const elapsed = room.startedAt ? (Date.now() - room.startedAt) / 1000 : 0;
  const frac = elapsed / room.settings.drawTime;
  const letters = room.word.split('');
  // deterministic hint positions
  const idxs = letters.map((c,i)=>c!==' '?i:-1).filter(i=>i>=0);
  // Never reveal so many letters that the word is given away: at most half
  // the letters (rounded down), whichever cap is smaller.
  const halfCap = Math.floor(idxs.length / 2);
  const limit = room.settings.hints;
  let revealCount;
  if (limit === 'auto' || limit === undefined) {
    revealCount = frac > 0.75 ? 2 : frac > 0.5 ? 1 : 0; // classic behaviour
  } else if (limit === 0) {
    revealCount = 0;
  } else {
    // spread the allowed hints over the turn: first at 40% (55% if only 1),
    // last by 85% of the draw time
    revealCount = 0;
    for (let i = 1; i <= limit; i++) {
      const t = limit === 1 ? 0.55 : 0.4 + 0.45 * (i - 1) / (limit - 1);
      if (frac >= t) revealCount = i;
    }
    revealCount = Math.min(revealCount, limit);
  }
  revealCount = Math.min(revealCount, halfCap);
  const hints = new Set();
  for (let k = 0; k < revealCount && idxs.length > 2; k++) hints.add(idxs[Math.floor((k+1)*idxs.length/(revealCount+1))]);
  // One blank group per word: letters joined by single spaces, word groups
  // joined by three spaces so the client can render a clear gap between
  // words ("ice cream" -> "_ _ _   _ _ _ _ _"). Hint indexes are positions
  // in the full phrase and never land on a space (idxs excludes spaces).
  let offset = 0;
  return room.word.split(' ').map(part => {
    const group = part.split('').map((c, j) => hints.has(offset + j) ? c : '_').join(' ');
    offset += part.length + 1; // +1 for the space between words
    return group;
  }).join('   ');
}

function publicState(room, forToken) {
  const isDrawer = room.drawerToken === forToken;
  return {
    code: room.code, phase: room.phase, settings: room.settings,
    hostToken: room.hostToken, round: room.round, drawerToken: room.drawerToken,
    players: room.players.map(p => ({ token:p.token, name:p.name, color:p.color, avatar:p.avatar, score:p.score, connected:p.connected, guessed: room.guessed.has(p.token), isHost: p.token===room.hostToken, isDrawer: p.token===room.drawerToken })),
    word: (isDrawer || room.phase==='reveal' || room.phase==='finished') ? room.word : null,
    masked: room.phase==='drawing' ? maskedWord(room) : '',
    choices: (isDrawer && room.phase==='choosing') ? room.choices : [],
    deadline: room.deadline, serverNow: Date.now(),
    paused: !!room.pausedAt, graceMs: RECONNECT_GRACE_MS,
    lastReveal: room.lastReveal,
    you: forToken
  };
}
function broadcast(room) {
  for (const p of room.players) {
    if (p.connected && p.socketId) io.to(p.socketId).emit('state', publicState(room, p.token));
  }
}
function chat(room, msg) {
  room.chatLog.push(msg);
  if (room.chatLog.length > 60) room.chatLog.splice(0, room.chatLog.length - 60);
  io.to(room.code).emit('chat', msg);
}
function systemChat(room, text) { chat(room, { system:true, text, ts:Date.now() }); }

function pickChoices(room) {
  const pack = packWords(room.settings.wordPack, room.settings.difficulty);
  const avail = pack.filter(w => !room.usedWords.has(w));
  // No repeats within a game until the chosen difficulty bucket runs out.
  const pool = avail.length >= 3 ? avail : pack;
  const out = [];
  while (out.length < 3) { const w = pool[Math.floor(Math.random()*pool.length)]; if (!out.includes(w)) out.push(w); }
  return out;
}

function startTurn(room) {
  const order = room.players.filter(p => p.connected);
  if (order.length < 2) { room.phase='lobby'; room.drawerToken=null; broadcast(room); return; }
  if (room.turnIdx >= order.length) { room.turnIdx = 0; room.round++; }
  if (room.round > room.settings.rounds) return finishGame(room);
  const drawer = order[room.turnIdx];
  room.drawerToken = drawer.token;
  room.pausedAt = null; room.pausedRemaining = null;
  room.phase = 'choosing';
  room.word = null; room.guessed = new Set(); room.ops = [];
  room.choices = pickChoices(room);
  room.deadline = Date.now() + 15000;
  io.to(room.code).emit('canvasClear');
  systemChat(room, `Round ${room.round} — ${drawer.name} is choosing a word…`);
  broadcast(room);
}
function beginDrawing(room, word) {
  room.pausedAt = null; room.pausedRemaining = null;
  room.word = word; room.usedWords.add(word);
  room.phase = 'drawing'; room.choices = [];
  room.startedAt = Date.now();
  room.deadline = Date.now() + room.settings.drawTime * 1000;
  const drawer = playerByToken(room, room.drawerToken);
  systemChat(room, `${drawer ? drawer.name : 'Someone'} is drawing! Guess in the chat.`);
  broadcast(room);
}
function endTurn(room, reason) {
  if (room.phase !== 'drawing' && room.phase !== 'choosing') return;
  room.pausedAt = null; room.pausedRemaining = null;
  if (room.drawerGraceTimer) { clearTimeout(room.drawerGraceTimer); room.drawerGraceTimer = null; }
  const drawer = playerByToken(room, room.drawerToken);
  const guessers = room.players.filter(p => p.token !== room.drawerToken && room.guessed.has(p.token));
  if (drawer && guessers.length) drawer.score += Math.min(150, guessers.length * 50);
  room.lastReveal = { word: room.word, drawerName: drawer ? drawer.name : '', drawerToken: room.drawerToken, guessedCount: guessers.length, reason: reason || 'time' };
  room.phase = 'reveal'; room.deadline = Date.now() + 4000;
  systemChat(room, room.word ? `The word was "${room.word}". ${guessers.length} player(s) guessed it.` : 'Turn skipped.');
  broadcast(room);
}
function nextTurn(room) {
  room.turnIdx++;
  const order = room.players.filter(p => p.connected);
  if (room.turnIdx >= order.length) { room.turnIdx = 0; room.round++; }
  if (room.round > room.settings.rounds) return finishGame(room);
  startTurn(room);
}
function finishGame(room) {
  room.phase = 'finished'; room.drawerToken = null; room.deadline = null;
  systemChat(room, 'Game over! 🏆');
  broadcast(room);
}

// room ticker: deadlines, hints, cleanup
setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms) {
    if (connectedPlayers(room).length === 0) {
      if (!room.emptySince) room.emptySince = now;
      if (now - room.emptySince > 5*60*1000) { rooms.delete(code); continue; }
    } else room.emptySince = null;
    if (room.deadline && now >= room.deadline) {
      if (room.phase === 'choosing') beginDrawing(room, room.choices[0]);
      else if (room.phase === 'drawing') endTurn(room, 'time');
      else if (room.phase === 'reveal') {
        // Don't collapse the game to lobby while someone is mid-reload:
        // hold the reveal briefly until they return or grace expires.
        const reloading = room.players.some(p => withinGrace(p, now));
        if (connectedPlayers(room).length < 2 && room.players.length >= 2 && reloading) {
          room.deadline = now + 3000;
          broadcast(room);
        } else nextTurn(room);
      }
    } else if (room.phase === 'drawing') {
      // Everyone connected has guessed and any reloading guesser's grace
      // has expired: the turn can end without waiting for the deadline.
      const drawer = playerByToken(room, room.drawerToken);
      if (drawer && drawer.connected && room.guessed.size > 0 && pendingGuessers(room, now).length === 0) {
        endTurn(room, 'all-guessed');
      } else {
        broadcast(room); // refresh masked hints + timer sync
      }
    }
  }
}, 1000);

io.on('connection', (socket) => {
  let myRoom = null, myToken = null;

  // True only for the socket currently bound to my player slot. A stale
  // pre-reload socket must not act (or disconnect) on behalf of the player.
  function isCurrent() {
    if (!myRoom || !myToken) return false;
    const me = playerByToken(myRoom, myToken);
    return !!me && me.socketId === socket.id;
  }

  function joinRoom(room, name, color, token, avatar, restore) {
    let player = token ? playerByToken(room, token) : null;
    if (restore && !player) return null; // expired/invalid saved session
    const returning = !!player;
    const wasDisconnected = returning && !player.connected;
    if (!player) {
      const av = cleanAvatar(avatar, color);
      // Fresh joins always get a server-generated token; a client-supplied
      // token only ever resumes an existing slot in this room.
      player = { token: Math.random().toString(36).slice(2) + Date.now().toString(36),
        name: cleanName(name), avatar: av, color: AVATAR_BODY_COLORS[av.body],
        score: 0, connected: true, socketId: socket.id, disconnectedAt: null };
      room.players.push(player);
      if (!room.hostToken) room.hostToken = player.token;
    } else {
      const oldSocketId = player.socketId;
      player.connected = true; player.socketId = socket.id; player.disconnectedAt = null;
      if (name) player.name = cleanName(name);
      if (avatar) { player.avatar = cleanAvatar(avatar, color); player.color = AVATAR_BODY_COLORS[player.avatar.body]; }
      else if (color) { player.color = cleanColor(color); player.avatar = cleanAvatar(null, color); }
      if (!player.avatar) player.avatar = cleanAvatar(null, player.color);
      // Returning in time cancels pending host transfer / drawer turn end.
      if (room.hostToken === player.token && room.hostGraceTimer) {
        clearTimeout(room.hostGraceTimer); room.hostGraceTimer = null;
      }
      if (room.drawerToken === player.token) {
        if (room.drawerGraceTimer) { clearTimeout(room.drawerGraceTimer); room.drawerGraceTimer = null; }
        if (room.pausedAt) {
          // Resume the paused turn with its remaining time.
          const pausedFor = Date.now() - room.pausedAt;
          if (room.phase === 'drawing' && room.startedAt) room.startedAt += pausedFor;
          room.deadline = Date.now() + (room.phase === 'choosing' ? 15000 : (room.pausedRemaining || 0));
          room.pausedAt = null; room.pausedRemaining = null;
        }
      }
      if (oldSocketId && oldSocketId !== socket.id) {
        const old = io.sockets.sockets.get(oldSocketId);
        if (old) old.disconnect(true);
      }
    }
    myRoom = room; myToken = player.token;
    socket.join(room.code);
    socket.emit('joined', { code: room.code, token: myToken,
      isHost: room.hostToken === myToken, restored: returning });
    socket.emit('chatHistory', room.chatLog);
    socket.emit('canvasSync', room.ops);
    systemChat(room, wasDisconnected ? `${player.name} reconnected 🔄` : `${player.name} joined the game.`);
    broadcast(room);
    return player;
  }

  socket.on('createRoom', ({ name, color, avatar, settings } = {}, ack) => {
    const room = newRoom(makeCode(), settings);
    rooms.set(room.code, room);
    const p = joinRoom(room, name, color, null, avatar, false);
    room.hostToken = p.token; broadcast(room);
    if (ack) ack({ ok:true, code: room.code, token: myToken, isHost: true });
  });

  socket.on('joinRoom', ({ code, name, color, avatar, token, restore } = {}, ack) => {
    const room = rooms.get(String(code||'').trim().toUpperCase());
    if (!room) {
      if (ack) ack({ ok:false, errorCode: restore ? 'session_expired' : 'room_not_found',
        error:'Room not found. Check the code — the host must keep the game open.' });
      return;
    }
    if (room.players.length >= 12 && !playerByToken(room, token)) {
      if (ack) ack({ ok:false, errorCode:'room_full', error:'Room is full (12 players).' }); return;
    }
    const player = joinRoom(room, name, color, token, avatar, !!restore);
    if (!player) {
      if (ack) ack({ ok:false, errorCode:'session_expired',
        error:'আগের গেমটা শেষ হয়ে গেছে। নতুন গেম শুরু করো বা কোড দিয়ে আবার জয়েন করো।' });
      return;
    }
    if (ack) ack({ ok:true, code: room.code, token: myToken, isHost: room.hostToken === myToken });
  });

  socket.on('leaveRoom', (...args) => {
    const ack = args.find(a => typeof a === 'function');
    const room = myRoom, token = myToken;
    if (room && token && isCurrent()) {
      const me = playerByToken(room, token);
      const wasHost = room.hostToken === token;
      const wasDrawer = room.drawerToken === token &&
        (room.phase === 'drawing' || room.phase === 'choosing');
      if (wasDrawer) endTurn(room, 'drawer-left');
      room.players = room.players.filter(p => p.token !== token);
      room.guessed.delete(token);
      socket.leave(room.code);
      if (room.players.length === 0) {
        clearGraceTimers(room);
        rooms.delete(room.code);
      } else {
        if (wasHost) {
          if (room.hostGraceTimer) { clearTimeout(room.hostGraceTimer); room.hostGraceTimer = null; }
          const next = connectedPlayers(room)[0] || room.players[0];
          room.hostToken = next.token;
          systemChat(room, `${next.name} is now the host.`);
        }
        if (me) systemChat(room, `${me.name} left.`);
        broadcast(room);
      }
    }
    myRoom = null; myToken = null;
    if (ack) ack({ ok:true });
  });

  socket.on('updateSettings', (settings) => {
    if (!isCurrent() || myRoom.hostToken !== myToken || myRoom.phase !== 'lobby') return;
    myRoom.settings = sanitizeSettings({ ...myRoom.settings, ...settings });
    broadcast(myRoom);
  });

  socket.on('startGame', () => {
    if (!isCurrent() || myRoom.hostToken !== myToken) return;
    if (connectedPlayers(myRoom).length < 2) { socket.emit('toast', 'Need at least 2 players to start. Invite friends with the link!'); return; }
    myRoom.players.forEach(p => p.score = 0);
    myRoom.round = 1; myRoom.turnIdx = 0; myRoom.usedWords = new Set(); myRoom.lastReveal = null;
    startTurn(myRoom);
  });

  socket.on('chooseWord', (word) => {
    if (!isCurrent() || myRoom.phase !== 'choosing' || myRoom.drawerToken !== myToken) return;
    if (!myRoom.choices.includes(word)) return;
    beginDrawing(myRoom, word);
  });

  socket.on('drawOp', (op) => {
    if (!isCurrent() || myRoom.phase !== 'drawing' || myRoom.drawerToken !== myToken || !op || typeof op !== 'object') return;
    if (op.type === 'undo') {
      // Remove exactly the last drawing ACTION: a whole stroke (all segments
      // sharing its sid), a fill/shape, or a clear marker (restoring what
      // was cleared). Broadcast the removed sid so every canvas removes the
      // same action even if segment counts differ due to batching.
      const removed = removeLastAction(myRoom.ops);
      if (!removed) return;
      socket.to(myRoom.code).emit('drawOp', { type:'undo', sid: removed.sid || null });
      return;
    }
    // 'clear' is stored as a marker op so it can be undone; redraw treats it
    // as a blank canvas and everything before it stays in the op list.
    if (myRoom.ops.length < 8000) myRoom.ops.push(op);
    socket.to(myRoom.code).emit('drawOp', op);
  });

  socket.on('guess', (text) => {
    if (!isCurrent() || !text) return;
    const me = playerByToken(myRoom, myToken); if (!me) return;
    const guess = String(text).slice(0, 80);
    if (myRoom.phase === 'drawing' && myRoom.drawerToken !== myToken && !myRoom.guessed.has(myToken)) {
      if (isCorrectGuess(guess, myRoom.word)) {
        myRoom.guessed.add(myToken);
        const remainFrac = Math.max(0, (myRoom.deadline - Date.now()) / (myRoom.settings.drawTime*1000));
        const pts = 100 + Math.round(400 * remainFrac);
        me.score += pts;
        systemChat(myRoom, `🎉 ${me.name} guessed the word! +${pts} points`);
        broadcast(myRoom);
        if (pendingGuessers(myRoom).length === 0) endTurn(myRoom, 'all-guessed');
        return;
      }
      if (levenshtein(norm(guess), norm(myRoom.word)) === 1 || levenshtein(normLoose(guess), normLoose(myRoom.word)) === 1) {
        socket.emit('chat', { system:true, text:`"${guess}" is very close! 🔥`, ts:Date.now() });
      }
    }
    // don't leak the word from drawer/guessed players
    if (myRoom.phase === 'drawing' && isCorrectGuess(guess, myRoom.word) && (myRoom.drawerToken === myToken || myRoom.guessed.has(myToken))) {
      socket.emit('chat', { system:true, text:'Shh — you already know the word! 🤫', ts:Date.now() });
      return;
    }
    chat(myRoom, { name: me.name, color: me.color, avatar: me.avatar, text: guess, ts: Date.now(), guessed: myRoom.guessed.has(myToken) });
  });

  socket.on('playAgain', () => {
    if (!isCurrent() || myRoom.hostToken !== myToken) return;
    myRoom.phase = 'lobby'; myRoom.round = 1; myRoom.turnIdx = 0; myRoom.drawerToken = null; myRoom.word = null; myRoom.lastReveal = null;
    myRoom.players.forEach(p => p.score = 0);
    broadcast(myRoom);
  });

  socket.on('disconnect', () => {
    if (!myRoom || !myToken) return;
    const room = myRoom, token = myToken;
    const me = playerByToken(room, token);
    // A stale pre-reload socket disconnecting must not mark the player
    // offline: only the socket currently bound to the slot counts.
    if (!me || me.socketId !== socket.id) return;
    me.connected = false; me.socketId = null; me.disconnectedAt = Date.now();
    systemChat(room, `${me.name} disconnected — waiting for reconnect…`);
    if (room.hostToken === token) scheduleHostTransfer(room, token);
    if (room.drawerToken === token && (room.phase === 'drawing' || room.phase === 'choosing')) {
      // Pause the turn clock while the drawer reloads; it resumes with the
      // remaining time on reconnect, or ends after the grace period.
      if (room.deadline && !room.pausedAt) {
        room.pausedRemaining = Math.max(0, room.deadline - Date.now());
        room.pausedAt = Date.now();
        room.deadline = null;
      }
      scheduleDrawerEnd(room, token);
    }
    broadcast(room);
  });
});

server.listen(PORT, () => console.log(`Guess What!!! live server on port ${PORT}`));
