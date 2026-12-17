// Scripted 2-player test: create room, join, start, choose word, stroke relay, correct guess scores, round reveal.
const { io } = require('socket.io-client');
const URL = process.env.TEST_URL || 'http://localhost:3100';
const wait = ms => new Promise(r => setTimeout(r, ms));
function assert(cond, msg) { if (!cond) { console.error('FAIL:', msg); process.exit(1); } console.log('ok -', msg); }
function onceState(sock, pred, timeout=8000) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout waiting for state')), timeout);
    const handler = s => { if (pred(s)) { clearTimeout(t); sock.off('state', handler); resolve(s); } };
    sock.on('state', handler);
  });
}
(async () => {
  const a = io(URL), b = io(URL);
  await Promise.all([new Promise(r=>a.on('connect',r)), new Promise(r=>b.on('connect',r))]);
  console.log('ok - both clients connected');

  const created = await new Promise(r => a.emit('createRoom', { name:'Host', color:'#e63946', settings:{rounds:1, drawTime:30, wordPack:'bangla'} }, r));
  assert(created.ok && created.code.length===6, 'host created room ' + created.code);

  const joined = await new Promise(r => b.emit('joinRoom', { code: created.code, name:'Friend', color:'#4361ee' }, r));
  assert(joined.ok, 'friend joined by code');

  const lobbyState = await onceState(a, s => s.players.filter(p=>p.connected).length===2);
  assert(lobbyState.players.some(p=>p.name==='Friend'), 'host sees friend in live player list');

  a.emit('startGame');
  const choosing = await onceState(a, s => s.phase==='choosing' && s.choices.length===3);
  assert(true, 'drawer offered 3 word choices: ' + choosing.choices.join(', '));
  const word = choosing.choices[0];

  const bDrawingP = onceState(b, s => s.phase==='drawing');
  a.emit('chooseWord', word);
  const bDrawing = await bDrawingP;
  assert(bDrawing.word === null && bDrawing.masked.includes('_'), 'guesser sees masked word only: ' + bDrawing.masked);

  const strokeP = new Promise(r => b.once('drawOp', r));
  a.emit('drawOp', { type:'seg', x1:10, y1:10, x2:120, y2:90, color:'#222222', size:6 });
  const stroke = await strokeP;
  assert(stroke.type==='seg' && stroke.x2===120, 'drawing stroke relayed live to guesser');

  const revealP = onceState(b, s => s.phase==='reveal');
  b.emit('guess', word);
  const reveal = await revealP;
  const friend = reveal.players.find(p=>p.name==='Friend');
  const host = reveal.players.find(p=>p.name==='Host');
  assert(friend.score > 100, 'correct guess scored points: ' + friend.score);
  assert(host.score === 50, 'drawer bonus applied: ' + host.score);
  assert(reveal.lastReveal.word === word, 'round reveal shows the word');

  console.log('\nALL TESTS PASSED');
  a.close(); b.close(); process.exit(0);
})().catch(e => { console.error('FAIL:', e.message); process.exit(1); });
