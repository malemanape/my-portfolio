import { Scene } from './scene'; import { Sound } from './sound';
const $ = <T extends Element>(q: string, r: ParentNode = document) => r.querySelector<T>(q)!, all = <T extends Element>(q: string, r: ParentNode = document) => [...r.querySelectorAll<T>(q)], clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const root = document.documentElement, cv = $<HTMLCanvasElement>('#stage'), t = new Scene(cv, n => `/s2/s/${n}.webp`, { onReady: () => cv.classList.add('on') }), snd = new Sound(), IDS = ['merlin', 'ariadne', 'thriftbite', 'hapag', 'kadugo'], NAMES = ['Merlin', 'Ariadne', 'ThriftBite', 'Hapag', 'Ka-dugo'], R = [104, 93.6, 98.8, 88.4, 96.2];
if (import.meta.env.DEV) Object.assign(window, { scene: t, snd });root.classList.toggle('no3d', !t.ok);

/* ---------- scrolling runs the story: places, and beats inside a place ---------- */
const acts = all<HTMLElement>('.act'), nav = all<HTMLAnchorElement>('nav a'), pA = $<HTMLElement>('#p0'), pB = $<HTMLElement>('#p4'), bell = $<HTMLElement>('#bell'), gears = $<HTMLElement>('#gears'), wins = $<HTMLElement>('#wins'), things = $<HTMLElement>('#things'), stackEl = $<HTMLElement>('#stack'), line = $<HTMLElement>('#line span');
const beats = acts.map(a => all<HTMLElement>('.beat', a)), COUNT = [1, 5, 4, 4, 1], cue = $<HTMLElement>('#cue'), sky = $<HTMLElement>('#sky'), flash = $<HTMLElement>('#flash');
/** which beats each block stays up for */
const holds = beats.map(l => { let n = 0; return l.map(b => { const a = n; n += Number(b.dataset.span ?? 1); return [a, n]; }); });
 beats.flat().forEach(b => all<HTMLElement>('.say', b).forEach((e, i) => e.style.setProperty('--i', String(i))));
/** what is said while the lights are down */
const LINES: [number, number, string][] = [[.45, .2, 'Everything I build starts as a spark.'], [1.3, .19, 'Long before the code, it was stories.'], [2.53, .15, 'Then I learned to forge them.'], [2.84, .13, 'Stack'], [3.19, .13, 'Now I need somewhere to aim.']];
let marks: [number, number][] = [], act = 0, on = true, beat = 0, there = true, wasOn = false, racked = false, drop = 0;
/** the words wait for the drawing: a place only speaks once the story has really arrived there */
const here = () => !t.ok || t.calm || Math.abs(t.story - act) < .13;
const rack = $<HTMLElement>('.rack'), labsEl = $<HTMLElement>('.labs');
const measure = () => { marks = acts.map(a => { const top = a.getBoundingClientRect().top + scrollY; return [top, Math.max(top, top + a.offsetHeight - innerHeight)]; }); const w = $<HTMLElement>('.weap', rack), c = w.offsetHeight / Number(w.dataset.h); drop = Math.max(0, 70 + 243 * c + 34 - (innerHeight - labsEl.offsetHeight - 40)); scroll(); };
const scroll = () => {
  const y = window.scrollY; let s = 0; for (let i = 0; i < marks.length; i++) { const [a, b] = marks[i]; if (y >= a - 1) s = i; if (y > b && marks[i + 1]) s = i + Math.min(1, (y - b) / Math.max(1, marks[i + 1][0] - b)); }
  t.setStory(s); act = Math.round(s); there = here(); on = Math.abs(s - act) < .05 && there; line.parentElement!.classList.toggle('on', !on); if (!marks[act]) return; const [a, b] = marks[act], n = COUNT[act]; beat = Math.floor(clamp((y - a) / Math.max(1, b - a), 0, .9999) * n); t.setBeat(act, beat);
  root.dataset.act = String(act); acts.forEach((x, i) => x.classList.toggle('here', i === act && on)); beats.forEach((l, i) => l.forEach((x, j) => { const [p, q] = holds[i][j], v = i === act && on && beat >= p && beat < q; x.classList.toggle('on', v); x.inert = !v; })); for (const [x, v] of [[gears, 0], [things, 1], [wins, 2]] as [HTMLElement, number][]) x.classList.toggle('on', on && act === v);
  nav.forEach(x => x.toggleAttribute('aria-current', Number(x.dataset.act) === act)); if (act !== 2 || !on) shut(); const l = LINES.find(l => Math.abs(s - l[0]) < l[1]); if (l) { line.textContent = l[2]; const u = 1 - Math.abs(s - l[0]) / l[1]; line.style.opacity = String(clamp(u * 2.2)); line.style.transform = `scale(${(1 + .035 * (1 - u)).toFixed(4)})`; } else line.style.opacity = '0';
  if (act === 3) { const u = clamp((y - a) / Math.max(1, b - a) * 4 / 2 * 1.25 - .16), e = u * u * (3 - 2 * u); t.pan = e; rack.style.transform = `translate3d(0,${(-e * drop).toFixed(1)}px,0)`; } cue.classList.toggle('on', s < .02); 
  if (act === 1 && beat !== cur) pick(beat, on && wasOn); else play(); if (act === 1 && on && !wasOn && !t.calm) snd.play('tvon', 1, .55); wasOn = act === 1 && on; const up = act === 3 && on && beat < 2; if (up !== racked) { racked = up; hoist(up); }
};
const top = (i: number, b = 0) => { const [x, y] = marks[i]; return b ? x + (y - x) * (b + .5) / COUNT[i] : x; }, go = (i: number, b = 0) => window.scrollTo({ top: top(i, b), behavior: 'instant' });
const jump = (id: string, b = 0) => { const el = $<HTMLElement>(id); go(acts.indexOf(el), b); el.tabIndex = -1; el.focus({ preventScroll: true }); };
addEventListener('scroll', () => scroll(), { passive: true }); addEventListener('resize', () => measure());
all<HTMLAnchorElement>('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); jump(a.getAttribute('href')!); }));

/* ---------- things laid over the drawing follow it ---------- */
const cogs = all<HTMLButtonElement>('button', gears), panes = all<HTMLButtonElement>('.win'), touch = all<HTMLButtonElement>('button', things);
const last = new WeakMap<Element, string>(), put = (el: HTMLElement, css: string) => { if (last.get(el) !== css) { last.set(el, css); el.style.cssText = css; } };
let uk = '';
t.onframe = () => {
  if (here() !== there) scroll();
  snd.hearth(t.story > 2.7 && t.story < 3.45 ? clamp((t.story - 2.72) / .14) * clamp((3.4 - t.story) / .1) : 0); if (t.story > 2.8 && t.story < 3.3 && Math.random() < .09) snd.play('crack', .4 + Math.random());
  sky.classList.toggle('on', act === 4 && t.story > 3.94);
  const [x, y, k] = t.spot('plate'), k0 = t.v.S * 1000 / 938, off = Math.abs(y - t.st.H / 2) / k0, first = t.story < 2, el = first ? pA : pB; { const n = k0.toFixed(4) + 'px'; if (n !== uk) root.style.setProperty('--u', uk = n); } pA.hidden = !first; pB.hidden = first;
  const po = clamp(1.4 - off / 190) * clamp(t.open * 6) * (1 - t.veil); put(el, `--px:${(x - t.st.W / 2).toFixed(1)}px;--py:${(y - t.st.H / 2).toFixed(1)}px;--ps:${(k / k0).toFixed(4)};--po:${po.toFixed(3)};${po < .5 ? 'visibility:hidden' : ''}`);
  if (act === 0) cogs.forEach((b, i) => { const [a, c, q] = t.spot('p' + i), d = R[i] * q * 1.5; put(b, `width:${d.toFixed(0)}px;height:${d.toFixed(0)}px;transform:translate(${(a - d / 2).toFixed(1)}px,${(c - d / 2).toFixed(1)}px)`); });
  if (act === 0 || act === 4) { const [a, c, q] = t.spot('bell'); put(bell, `width:${(220 * q).toFixed(0)}px;height:${(200 * q).toFixed(0)}px;transform:translate(${(a - 110 * q).toFixed(1)}px,${(c - 100 * q).toFixed(1)}px)`); }
  if (act === 1) touch.forEach(b => { const p = t.things[b.dataset.t!]; put(b, p ? `width:${p[2].toFixed(0)}px;height:${p[2].toFixed(0)}px;transform:translate(${(p[0] - p[2] / 2).toFixed(1)}px,${(p[1] - p[2] / 2).toFixed(1)}px)` : 'visibility:hidden'); });
  if (act === 2) { panes.forEach((b, i) => { const p = t.facts[i]; b.style.visibility = p ? '' : 'hidden'; if (p) b.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; }); if (openAt >= 0) placeFact(); }
};
cogs.forEach((b, i) => { b.addEventListener('click', () => jump('#projects', i)); b.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') t.hover = i; }); b.addEventListener('pointerleave', () => t.hover = -1); });

/* ---------- sound, and the room ---------- */
const sb = $<HTMLButtonElement>('#sound'), music = (v?: boolean) => { const q = snd.toggle(v); sb.setAttribute('aria-pressed', String(q)); t.music = q; t.wake(); }; sb.addEventListener('click', () => music());
touch.forEach(b => b.addEventListener('click', () => { const k = b.dataset.t; if (k === 'lamp') { t.lampOn = !t.lampOn; snd.play('click'); } else if (k === 'valve') { t.vent = 1; snd.play('steam'); } else if (k === 'gramo') music(); else jump('#story'); t.wake(); }));

/* ---------- the television ---------- */
const keys = all<HTMLButtonElement>('.keys button'), panels = all<HTMLElement>('.info [role=tabpanel]'), vids = all<HTMLVideoElement>('.tube video'), tube = $<HTMLElement>('.tube'), snow = $<HTMLCanvasElement>('#snow'), name = $<HTMLElement>('.set .name'), knob = $<HTMLElement>('.knob'), pause = $<HTMLButtonElement>('.pause'), set = $<HTMLElement>('.set'); let cur = -1, held = t.calm, hiss = 0;
const play = () => { const v = vids[Math.max(0, cur)]; if (act === 1 && !held && !document.hidden) { if (!v.src) v.src = `/s2/v/${IDS[Math.max(0, cur)]}.mp4`; v.play().catch(() => {}); } else v.pause(); vids.forEach((o, i) => i !== cur && o.pause()); };
const fuzz = () => { snd.play('channel'); if (t.calm) return; const g = snow.getContext('2d')!, d = g.createImageData(96, 60); cancelAnimationFrame(hiss); const end = performance.now() + 360; tube.classList.add('snow'); const f = (n: number) => { const bar = (n / 5) % 60; for (let i = 0; i < 5760; i++) { const v = Math.random() * 200 + (Math.abs((i / 96 | 0) - bar) < 6 ? 55 : 0); d.data[i * 4] = v * .8; d.data[i * 4 + 1] = v; d.data[i * 4 + 2] = v * .95; d.data[i * 4 + 3] = 255; } g.putImageData(d, 0, 0); if (n < end) hiss = requestAnimationFrame(f); else tube.classList.remove('snow'); }; hiss = requestAnimationFrame(f); };
const pick = (i: number, seen = false) => { const first = !seen; if (i === cur) return; const old = panels[cur]; cur = i; if (!first) fuzz(); keys.forEach((b, j) => { b.setAttribute('aria-selected', String(j === i)); b.tabIndex = j === i ? 0 : -1; }); panels.forEach((p, j) => { p.hidden = j !== i; p.classList.remove('out'); }); if (old && seen && !t.calm) { const g = old.cloneNode(true) as HTMLElement; g.removeAttribute('id'); g.hidden = false; g.inert = true; g.className = 'out'; g.removeAttribute('role'); old.parentElement!.append(g); setTimeout(() => g.remove(), 260); } vids.forEach((v, j) => v.classList.toggle('on', j === i)); name.textContent = NAMES[i]; knob.style.setProperty('--ch', String(i)); t.setDial(i); set.classList.remove('jolt'); void set.offsetWidth; if (!first) set.classList.add('jolt'); play(); };
/** choosing a project is the same as scrolling to it, so the two never disagree */
const tune = (i: number, focus = false) => { go(1, i); if (focus) keys[i].focus({ preventScroll: true }); };
keys.forEach((b, i) => { b.addEventListener('click', () => tune(i)); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key], n = Number(e.key); if (d) { e.preventDefault(); tune((i + d + 5) % 5, true); } else if (n >= 1 && n <= 5) tune(n - 1, true); }); });
knob.addEventListener('click', () => tune((cur + 1) % 5)); const label = () => { pause.textContent = held ? 'Play' : 'Pause'; pause.setAttribute('aria-label', held ? 'Play the demo' : 'Pause the demo'); }; pause.addEventListener('click', () => { held = !held; label(); play(); }); label(); document.addEventListener('visibilitychange', () => play());

/* ---------- the windows ---------- */
const fact = $<HTMLElement>('#fact'), cards = all<HTMLElement>('#fact>div'), seen = new Set<number>(), count = $('#count'); let openAt = -1;
const placeFact = () => { const p = t.facts[openAt]; if (!p) return; const w = fact.offsetWidth, h = fact.offsetHeight, wide = innerWidth > 760, right = p[0] + 40 + w < innerWidth - 8, x = wide ? right ? p[0] + 40 : p[0] - 40 - w : clamp(p[0] - w / 2, 10, innerWidth - w - 10), y = wide ? clamp(p[1] - h / 2, 66, innerHeight - h - 40) : p[1] + 34; fact.style.left = x + 'px'; fact.style.top = Math.min(y, innerHeight - h - 10) + 'px'; };
let bye = 0;
function shut(back = false) { if (openAt < 0) return; const b = panes[openAt]; b.setAttribute('aria-expanded', 'false'); openAt = -1; if (t.calm) fact.hidden = true; else { fact.classList.add('bye'); clearTimeout(bye); bye = window.setTimeout(() => { fact.hidden = true; fact.classList.remove('bye'); }, 230); } if (back) b.focus({ preventScroll: true }); }
panes.forEach((b, i) => b.addEventListener('click', () => { const same = openAt === i; shut(); if (same) return; snd.play('window'); openAt = i; seen.add(i); b.classList.add('seen'); b.setAttribute('aria-expanded', 'true'); cards.forEach((c, j) => c.hidden = j !== i); const tm = cards[i].querySelector('time'); if (tm) tm.textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' }); clearTimeout(bye); fact.classList.remove('bye'); fact.hidden = false; count.textContent = `${seen.size} of 7`; t.found = seen.size; if (seen.size === 7) $<HTMLElement>('#wish').hidden = false; placeFact(); }));
fact.addEventListener('click', e => { if (!(e.target as Element).closest('a')) shut(true); }); addEventListener('keydown', e => { if (e.key === 'Escape') shut(true); });

/* ---------- the rack comes down on its chains, stops hard, and everything on it swings ---------- */
const weap = all<HTMLButtonElement>('.weap'), hoistEl = $<HTMLElement>('.hoist'); let landing = 0, haul: Animation | undefined;
const hoist = (down: boolean) => { clearTimeout(landing); if (t.calm || !t.ok) return; const was = haul ? getComputedStyle(hoistEl).transform : 'translateY(-126svh)', top = 'translateY(-126svh)'; haul?.cancel(); snd.play('chain', down ? 1 : .6);
  haul = hoistEl.animate(down ? [{ transform: was, easing: 'cubic-bezier(.35,.1,.75,.8)' }, { transform: 'none', offset: .6, easing: 'ease-out' }, { transform: 'translateY(-1.3svh)', offset: .71, easing: 'ease-in' }, { transform: 'none', offset: .82, easing: 'ease-out' }, { transform: 'translateY(-.35svh)', offset: .9, easing: 'ease-in' }, { transform: 'none' }] : [{ transform: was }, { transform: top }], { duration: down ? 1000 : 560, easing: down ? 'linear' : 'cubic-bezier(.55,0,.85,.4)', fill: 'forwards' });
  if (!down) return; [0, 1, 2, 3, 4].forEach(i => snd.play('clank', i ? .5 : 1, .6 + i * .045)); landing = window.setTimeout(() => { if (racked) t.kick = Math.max(t.kick, 1.1); }, 600); };

/* ---------- the volley, and the sky it leaves behind ---------- */
t.cue = (n, v, at) => snd.play(n, v, at); t.onshot = () => { snd.play('shot'); flash.animate([{ opacity: .95 }, { opacity: .55, offset: .25 }, { opacity: 0 }], { duration: 520, easing: 'ease-out' }); };
cv.addEventListener('click', e => { if (act !== 4) return; t.light(e.clientX, e.clientY); });

/* ---------- strike the blade: every blow heats another word ---------- */
const runes = all<HTMLElement>('.runes li'), strike = $<HTMLElement>('#strike'); let lit = 0;
strike.addEventListener('click', () => t.strike()); t.onhit = mine => { if (Math.abs(t.story - 3) > .1) return; snd.play('strike', act === 3 && beat === 2 ? 1 : .22); if (act !== 3 || !on || beat !== 2) return; if (mine || t.calm) { runes[lit++ % runes.length].classList.add('lit'); if (lit === runes.length) { strike.classList.add('done'); t.flash = 1.8; t.kick = 2.4; } } };

/* ---------- certificates: point at a line, see the real thing ---------- */
const real = all<HTMLElement>('.sheet .real'), seals = all<HTMLElement>('.seals a'); seals.forEach((a, i) => { const f = (v: boolean) => () => real.forEach((r, j) => r.classList.toggle('on', v && i === j)); a.addEventListener('pointerenter', f(true)); a.addEventListener('focus', f(true)); a.addEventListener('pointerleave', f(false)); a.addEventListener('blur', f(false)); });

/* ---------- the long stories ---------- */
const dlg = $<HTMLDialogElement>('#detail'), pg = $<HTMLElement>('.page'), det = all<HTMLElement>('.page>div'), grip = $<HTMLElement>('.held'), hi = $<HTMLImageElement>('.held img');
let taken: HTMLButtonElement | null = null, leaving = false, fly: Animation | undefined;
/** where the held weapon has to stand to cover the one on the rack. The four that hang by the handle are upside down there */
const onRack = (b: HTMLButtonElement) => { const f = b.getBoundingClientRect(), r = grip.getBoundingClientRect(), k = f.height / Math.min(r.height, r.width * f.height / f.width); return `translate(0,0) translate(${(f.left + f.width / 2 - r.left - r.width / 2).toFixed(1)}px,${(f.top + f.height / 2 - r.top - r.height / 2).toFixed(1)}px) scale(${k.toFixed(4)}) rotate(${b.dataset.more === 'tools' ? 0 : 180}deg)`; };
all<HTMLButtonElement>('[data-more]').forEach(b => b.addEventListener('click', async () => {
  const id = b.dataset.more!, im = b.matches('.weap'); if (dlg.open) return; if (im) { hi.src = b.dataset.up!; await hi.decode().catch(() => {}); if (dlg.open) return; }
  det.forEach(d => d.hidden = d.dataset.id !== id); dlg.classList.toggle('armed', im); dlg.setAttribute('aria-label', $('h3', det.find(d => d.dataset.id === id)!).textContent!); close = false; leaving = false; grip.style.setProperty('--zoom', '1'); dlg.classList.remove('bye'); dlg.showModal(); pg.scrollTop = 0; root.style.overflow = 'hidden'; snd.play(im ? 'lift' : 'page'); setTimeout(() => { if (dlg.open) t.asleep = true; }, 600);
  // lifted off its hook, turned over, and into your hands
  if (im) { taken = b; if (!t.calm) { b.style.visibility = 'hidden'; const from = onRack(b); fly = grip.animate([{ transform: from }, { transform: from.replace('translate(0,0)', 'translate(0,-26px)'), offset: .16 }, { transform: 'translate(0,0) translate(0,0) scale(1.03) rotate(-2.5deg)', offset: .8 }, { transform: 'translate(0,0) translate(0,0) scale(1) rotate(0deg)' }], { duration: 900, easing: 'cubic-bezier(.45,.05,.2,1)' }); } }
}));
/** everything that opened also closes: the words fade, and a weapon goes back on its hook before the page wakes up */
const leave = () => { if (!dlg.open || leaving) return; const b = taken; taken = null; t.asleep = false; t.wake(); const end = () => { if (b) b.style.visibility = ''; dlg.classList.remove('bye'); leaving = false; dlg.close(); }; if (t.calm) return end(); leaving = true; grip.style.setProperty('--zoom', '1'); grip.style.setProperty('--ry', '0deg'); dlg.classList.add('bye'); if (!b) { setTimeout(end, 430); return; } fly?.cancel(); snd.play('hang', 1, .5); grip.animate([{ transform: 'translate(0,0) translate(0,0) scale(1) rotate(0deg)' }, { transform: onRack(b) }], { duration: 540, easing: 'cubic-bezier(.5,0,.25,1)', fill: 'forwards' }).finished.then(q => { end(); q.cancel(); }); };
dlg.addEventListener('cancel', e => { e.preventDefault(); leave(); });
// lean in: the picture is drawn far larger than it is shown, so pointing at a part of it brings the work up close
const lean = (e: PointerEvent | MouseEvent, z: number) => { const r = grip.getBoundingClientRect(); grip.style.setProperty('--ox', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`); grip.style.setProperty('--oy', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`); grip.style.setProperty('--zoom', String(z)); grip.style.setProperty('--ry', '0deg'); };
let close = false; grip.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') lean(e, 1.9); else if (close) lean(e, 1.9); }); grip.addEventListener('pointerleave', () => grip.style.setProperty('--zoom', '1')); grip.addEventListener('click', e => { if ((e as PointerEvent).pointerType !== 'touch') return; close = !close; lean(e, close ? 1.9 : 1); });
pg.addEventListener('pointermove', e => { grip.style.setProperty('--ry', `${((e.clientX / innerWidth - .3) * 34).toFixed(1)}deg`); });
dlg.addEventListener('close', () => root.style.overflow = ''); $('.back', dlg).addEventListener('click', leave); pg.addEventListener('click', e => { if (e.target === pg) leave(); }); let warm = false; t.onready = () => { if (warm) return; warm = true; weap.forEach(b => { new Image().src = b.dataset.up!; }); };

/* ---------- the bell ---------- */
bell.addEventListener('click', () => t.ringBell()); $('#copy').addEventListener('click', async e => { const b = e.currentTarget as HTMLElement; try { await navigator.clipboard.writeText('dev.malemanape@gmail.com'); b.textContent = 'Copied'; t.ringBell(); } catch { b.textContent = 'Select the address above to copy it'; } setTimeout(() => b.textContent = 'Copy the address', 2200); });
new ResizeObserver(() => measure()).observe(document.body); pick(0); measure();
