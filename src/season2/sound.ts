// All sound is made here, nothing is downloaded, and nothing plays until someone asks for it.
// Every sound is started by the drawing itself, on the frame the thing happens. When the moment is known in advance
// (a bell about to be struck, a rocket about to open) it is booked ahead, minus the delay of the listener's own speakers.
type Ctx = AudioContext | OfflineAudioContext;
export class Sound {
  on = false; private a?: Ctx; private out!: GainNode; private echo!: DelayNode; private timer = 0; private step = 0; private noise!: AudioBuffer; private fire!: GainNode; private lvl = -1; private last: Record<string, number> = {};
  /** an offline context can be handed in, to measure the sounds without speakers */
  boot(ctx?: Ctx) {
    const a = this.a = ctx ?? new AudioContext(), out = this.out = a.createGain(), lim = a.createDynamicsCompressor(); lim.threshold.value = -12; lim.ratio.value = 14; lim.attack.value = .001; lim.release.value = .16; out.gain.value = ctx ? .74 : 0; out.connect(lim); lim.connect(a.destination);
    const d = this.echo = a.createDelay(2), f = a.createGain(), w = a.createGain(), lp = a.createBiquadFilter(); d.delayTime.value = .46; f.gain.value = .42; w.gain.value = .5; lp.type = 'lowpass'; lp.frequency.value = 1900; d.connect(lp); lp.connect(f); f.connect(d); lp.connect(w); w.connect(out);
    const n = this.noise = a.createBuffer(1, a.sampleRate * 3, a.sampleRate), c = n.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1;
    const bed = a.createGain(), bl = a.createBiquadFilter(); bed.gain.value = .02; bl.type = 'lowpass'; bl.frequency.value = 260; bed.connect(bl); bl.connect(out); for (const [q, dt] of [[55, 0], [82.4, 4], [110, -5]]) { const o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = q; o.detune.value = dt; o.connect(bed); o.start(); }
    // the hearth: a low roar that follows the fire on the page
    const r = a.createBufferSource(), rf = a.createBiquadFilter(); r.buffer = n; r.loop = true; rf.type = 'lowpass'; rf.frequency.value = 420; this.fire = a.createGain(); this.fire.gain.value = 0; r.connect(rf); rf.connect(this.fire); this.fire.connect(out); r.start();
  }
  toggle(v = !this.on) { if (!this.a) this.boot(); const a = this.a as AudioContext; this.on = v; if (v) a.resume(); this.out.gain.cancelScheduledValues(a.currentTime); this.out.gain.setTargetAtTime(v ? .74 : 0, a.currentTime, v ? .5 : .15); clearTimeout(this.timer); if (v) this.tune(); return v; }
  /** how high the hearth burns, 0 to 1 */
  hearth(k: number) { if (!this.on || Math.abs(k - this.lvl) < .03) return; this.lvl = k; this.fire.gain.setTargetAtTime(k * .2, this.a!.currentTime, .18); }
  /** a worn music box in A minor. It wanders, but it always finds its way home */
  private tune = () => { if (!this.on) return; const N = [220, 261.6, 329.6, 392, 440, 523.3, 659.3], P = [[4, 2, 1], [3, 2, 5], [5, 4, 2], [6, 5, 4], [4, 1, 0]][this.step++ % 5], t = this.now(); let at = 0; for (const n of P) { this.bell(t + at, N[n], .07, 2.6, true); at += .34 + Math.random() * .1; } if (this.step % 5 === 0) this.bell(t + at, 110, .1, 4, true); this.timer = window.setTimeout(this.tune, (at + 1.1 + Math.random() * 1.3) * 1000); };
  private now() { return this.a!.currentTime + .004; }
  private env(t: number, v: number, len: number, rise = .003) { const g = this.a!.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + rise); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(this.out); return g; }
  private bell(t: number, hz: number, v: number, len: number, wet = false) { for (const [m, k] of [[1, 1], [2.76, .28], [5.4, .1]]) { const o = this.a!.createOscillator(), g = this.env(t, v * k, len / m ** .6); o.frequency.value = hz * m; o.connect(g); if (wet) g.connect(this.echo); o.start(t); o.stop(t + len); } }
  private thud(t: number, hz: number, v: number, len: number, to = 28) { const o = this.a!.createOscillator(), g = this.env(t, v, len); o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(to, t + len); o.connect(g); o.start(t); o.stop(t + len); }
  /** a breath of noise that slides from one colour to another */
  private hiss(t: number, len: number, hz: number, v: number, q = .8, to = hz, rise = .003) { const a = this.a!, s = a.createBufferSource(), f = a.createBiquadFilter(), g = this.env(t, v, len, rise); s.buffer = this.noise; s.loop = true; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(hz, t); f.frequency.exponentialRampToValueAtTime(to, t + len); s.connect(f); f.connect(g); s.start(t, Math.random() * 2); s.stop(t + len); }
  /** iron on iron: short, inharmonic, never two alike */
  private iron(t: number, hz: number, v: number, len = .5) { const k = .94 + Math.random() * .12; for (const [m, q] of [[1, 1], [1.51, .7], [2.32, .5], [3.87, .3]]) { const o = this.a!.createOscillator(), g = this.env(t, v * q, len / m ** .5); o.type = 'triangle'; o.frequency.value = hz * m * k; o.connect(g); o.start(t); o.stop(t + len); } this.hiss(t, .03, 2800, v * 1.4); }
  private made: Record<string, (t: number, v: number) => void> = {
    strike: (t, v) => { this.bell(t, 612, .3 * v, 1.5); this.bell(t, 1390, .14 * v, .9); this.hiss(t, .07, 2600, .6 * v); this.thud(t, 150, .3 * v, .16); },
    steam: (t, v) => this.hiss(t, 1.5, 4200, .3 * v, .5, 1600, .03), hiss: (t, v) => this.hiss(t, 1.4, 5200, .11 * v, .6, 3600, .2), drip: (t, v) => { this.thud(t, 1500 + Math.random() * 700, .06 * v, .07, 900); },
    channel: (t, v) => this.hiss(t, .36, 2400, .2 * v, .3), tvon: (t, v) => { this.thud(t, 90, .24 * v, .22, 60); this.hiss(t + .03, .45, 3400, .2 * v, .3, 7000, .1); }, click: (t, v) => { this.hiss(t, .03, 1700, .4 * v); this.thud(t, 260, .14 * v, .05, 120); },
    page: (t, v) => this.hiss(t, .5, 700, .45 * v, .6, 2600, .12), book: (t, v) => { this.thud(t, 74, .34 * v, .5, 40); this.hiss(t + .05, .9, 420, .3 * v, .5, 1500, .2); for (let i = 0; i < 4; i++) this.hiss(t + .22 + i * .15, .22, 1500, .16 * v, .7, 3200, .06); },
    rise: (t, v) => { for (let i = 0; i < 7; i++) this.hiss(t + i * .075, .14, 900 + i * 160, .26 * v, .9, 1900, .03); }, fall: (t, v) => this.hiss(t, 1.2, 900, .4 * v, .5, 150, .35), part: (t, v) => { this.hiss(t, 1.1, 170, .8 * v, .7, 420, .3); for (let i = 0; i < 5; i++) this.iron(t + .05 + i * .11, 190 - i * 14, .05 * v, .2); },
    window: (t, v) => this.bell(t, 880, .12 * v, 2, true), bell: (t, v) => this.bell(t, 392, .34 * v, 5, true), gas: (t, v) => { this.hiss(t, .28, 900, .4 * v, .7, 240, .02); this.thud(t, 120, .16 * v, .2, 60); }, hearth: (t, v) => { this.hiss(t, 1.3, 300, .7 * v, .5, 900, .22); this.thud(t + .06, 70, .4 * v, .7, 34); },
    crack: (t, v) => this.hiss(t, .02 + Math.random() * .03, 1500 + Math.random() * 2500, .2 * v, 1.2), chain: (t, v) => { for (let i = 0; i < 11; i++) this.iron(t + i * .055 + Math.random() * .02, 1500 + Math.random() * 900, .075 * v * (1 - i / 16), .09); }, clank: (t, v) => { this.iron(t, 340, .15 * v, .55); this.thud(t, 110, .28 * v, .2, 50); },
    lift: (t, v) => { this.iron(t, 520, .1 * v, .4); this.hiss(t + .03, .34, 1800, .11 * v, 1.6, 5200, .1); }, hang: (t, v) => { this.iron(t, 430, .13 * v, .45); this.thud(t, 130, .18 * v, .14, 60); }, slide: (t, v) => this.hiss(t, .8, 500, .5 * v, .9, 1400, .3), fuse: (t, v) => this.hiss(t, .78, 5200, .16 * v, .5, 7600, .12), snap: (t, v) => { this.iron(t, 900, .14 * v, .12); this.hiss(t, .03, 3000, .5 * v); },
    shot: (t, v) => { this.hiss(t, .06, 3200, .42 * v); this.hiss(t, 1.9, 420, .8 * v, .4, 60, .006); this.thud(t, 92, .5 * v, .9); }, launch: (t, v) => this.hiss(t, .45, 1200, .3 * v, 3, 3400, .1), firework: (t, v) => { this.thud(t, 78, .3 * v, .6); this.hiss(t, .05, 2200, .3 * v); this.hiss(t + .05, 1.1, 2600, .12 * v, .5, 900, .05); },
    tick: (t, v) => { this.hiss(t, .012, 3600, .1 * v, 2); this.thud(t, 1900, .02 * v, .02, 1200); }, strain: (t, v) => { this.hiss(t, 1.45, 130, 1.3 * v, 3, 210, .5); this.hiss(t + .2, 1.2, 640, .6 * v, 9, 900, .6); }, clunk: (t, v) => { this.thud(t, 96, .55 * v, .4); this.iron(t, 240, .16 * v, .5); this.hiss(t + .03, 1, 3800, .16 * v, .5, 1500, .03); },
  };
  get names() { return Object.keys(this.made); }
  /** at: seconds from now until the moment shows on screen */
  play(n: string, v = 1, at = 0) {
    if (!this.on || !this.made[n]) return; const a = this.a as AudioContext, lag = Math.min(.25, (a.baseLatency || 0) + (a.outputLatency || 0)), t = this.now() + Math.max(0, at - lag);
    // the same sound twice in one instant is only louder, not better
    if (Math.abs(t - (this.last[n] ?? -9)) < .035) return; this.last[n] = t; this.made[n](t, v);
  }
  /** for the measuring script */
  raw(n: string, t: number, v = 1) { this.made[n](t, v); }
}
