// Runs a solo match inside the page, behind the same interface as a WebSocket.
// The static edition uses this in place of server/server.js.
import { TICK, FACTIONS } from './shared/rules.js';
import { Game } from './shared/sim.js';
import { Bot } from './shared/bot.js';

const seed = () => crypto.getRandomValues(new Uint32Array(1))[0];

export class LocalMatch {
  constructor(paused = () => false) {
    this.readyState = 0; this.paused = paused;
    setTimeout(() => { this.readyState = 1; this.onopen?.(); });
  }
  tell(m) { this.onmessage?.({ data: JSON.stringify(m) }); }
  lobby(phase) {
    const seats = FACTIONS.map((f, i) => (i ? { name: `${f.name} Bot`, bot: true, on: true } : { name: this.name, bot: false, on: true }));
    this.tell({ t: 'lobby', room: '', phase, host: 0, seats, you: 0 });
  }
  snap() { const ev = this.game.events; this.game.events = []; this.tell({ t: 'snap', s: this.game.view(0), ev }); }
  start() {
    clearInterval(this.timer);
    this.game = new Game(seed());
    this.bots = [1, 2, 3].map(i => new Bot(i, seed()));
    this.lobby('play');
    this.snap(); // the first match opens paused, behind the help
    let last = performance.now(), due = 0;
    this.timer = setInterval(() => {
      const now = performance.now();
      if (!this.paused()) due = Math.min(due + (now - last) / 1000, TICK * 5);
      last = now;
      if (due < TICK) return;
      for (; due >= TICK && !this.game.over; due -= TICK) { for (const b of this.bots) b.act(this.game, TICK); this.game.step(); }
      this.snap();
      if (this.game.over) { clearInterval(this.timer); this.lobby('over'); }
    }, 25);
  }
  send(text) {
    const m = JSON.parse(text);
    if (m.t === 'join') { this.name = m.name; this.start(); }
    else if (m.t === 'again' && this.game.over) this.start();
    else if (m.t === 'chat') this.tell({ t: 'chat', p: 0, m: m.m, name: this.name });
    else if (m.t === 'cmd') { const no = this.game.command(0, m.c); if (no) this.tell({ t: 'no', m: no }); }
  }
  close() { clearInterval(this.timer); this.readyState = 3; this.onclose?.(); }
}
