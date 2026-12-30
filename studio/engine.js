// The video engine. It lays a story on one clock and draws any moment of it as a 1080x1920 picture.
// A story file (stories/<name>/story.js) decides WHAT is shown. This file decides HOW.
import * as THREE from './three.module.js';
import { buildCharacter, setShirtName, halo, MOVES, CAST, cues, mouthAt } from './character.js';
import { heaven, condo, bedroom, fridge, pop, dust } from './props.js';
import { road, jeep, stadium, magic, board, hell, shout, chair, gas, isla, court, prutas, bilao, luha, ospital, ward } from './props2.js';
import { buildStage } from './stage.js';

const PI = Math.PI;
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), io = x => (x = cl(x), x * x * (3 - 2 * x)), lerp = (a, b, k) => a + (b - a) * k;
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)), bare = id => id.split('#')[0], plain = x => x.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}-]+$/gu, '');
/** Marks a view as b-roll and gives it a whoosh. */
export const b = o => ({ broll: 1, ch: () => [], ...o, sfx: [[0, 'whoosh', .35], ...(o.sfx || [])] });
/** One big comic word. Palettes: RED, PURPLE, GOLD, GREY. */
export const PAL = { RED: ['#ffb35a', '#ff7a3a', '#fff3dc', '#d8232f'], PURPLE: ['#5a259a', '#43187c', '#ffe27a', '#c2264a'], GOLD: ['#ffe27a', '#f6b92e', '#fffaf0', '#1f8f4a'], GREY: ['#8a7fb0', '#6f6498', '#fffaf0', '#3b2a66'] };
export const word = (text, pal = 'RED', o = {}) => b({ set: 'shout', word: text, pal: PAL[pal] || pal, cam: [[0, 0, 7.6], [0, 0, 7.0], [0, 0, 0], [0, 0, 0], 38], ...o, sfx: [[0, 'thud', .8], ...(o.sfx || [])] });

export async function load(storyUrl, voiceUrl, config = {}) {
  const L = await (await fetch(voiceUrl)).json(), story = (await import(storyUrl)).default({ L, b, word, cl, io, lerp, PAL });
  // every line, word and cut on one clock
  let clock = 0; const lay = (list, title) => list.map(s => {
    const at = {}; let t = s.pre ?? .1; s.k.forEach((k, i) => { if (!L[k]) throw Error('voice.json has no line "' + k + '"'); at[k] = t; t += L[k].dur + (i < s.k.length - 1 ? .12 : 0); }); const d = t + (s.post ?? .3);
    const T = (k, f = 0) => at[k] + L[k].dur * f, W = (k, w, n = 0) => { let c = 0; const i = L[k].text.split(/\s+/).findIndex(x => { const y = plain(x), z = w.toLowerCase(); return (w.length < 4 ? y == z : y.startsWith(z)) && c++ == n; }); if (i < 0) throw Error(`word "${w}" (number ${n + 1}) is not in line ${k}: ${L[k].text}`); return at[k] + Math.max(0, L[k].w[i] - .03); };
    const v = s.v(T, W), r = { t0: clock, d, at, title, v: v.map(([a, w], i) => ({ a, b: v[i + 1]?.[0] ?? d, title, ch: () => [], ...w })) };
    r.v.forEach((w, i) => { if (w.b - w.a < .25) throw Error(`view ${i} of [${s.k}] lasts ${(w.b - w.a).toFixed(2)} s; the shortest allowed is 0.25 s`); }); clock += d; return r; });
  const HOOK = lay(story.hook || [], 1), hookEnd = clock, PLAN = [...HOOK, ...lay(story.shots, 0)], TOTAL = Math.round(clock * 30) / 30;

  function events() {                                  // every sound with its time, for tools/mix.py
    const ev = [], amb = []; for (const s of PLAN) { for (const k in s.at) ev.push([s.t0 + s.at[k], 'voice/' + k, 1.5]);
      for (const w of s.v) { const len = w.b - w.a, g = w.mute ?? .8; amb.push([s.t0 + w.a, s.t0 + w.b, w.bed || w.set]); for (const [t, n, q = 1] of w.sfx || []) ev.push([s.t0 + w.a + t, n, q, 'story']);
        for (const [id, seq] of w.ch(0, w.a)) seq.forEach(([a, n, rt], i) => { const r = (rt || 1) * (CAST[bare(id)].pep || 1), M = MOVES[n]; if (!M) throw Error('no move called ' + n); const end = Math.min(len, seq[i + 1]?.[0] ?? len); for (let k = 0; k < (M.loop ? 60 : 1); k++) for (const [t, x, q] of M.sfx) { const u = a + (k * M.len + t) / r; if (u >= 0 && u < end - .02) ev.push([s.t0 + w.a + u, x, q * g]); } }); } }
    return { total: TOTAL, hookEnd, ev, amb }; }

  async function setup(w, h) {
    setShirtName(config.shirtName); const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(w, h); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; const f = new FontFace('Anton', `url(${new URL('./anton.woff2', import.meta.url)})`); await f.load(); document.fonts.add(f);
    const sc = new THREE.Scene(); sc.background = new THREE.Color('#0b0610'); const hemi = new THREE.HemisphereLight('#e8f1ff', '#cdb88f', 2.15), sun = new THREE.DirectionalLight('#fff2d8', 2.6); sun.castShadow = true; sun.shadow.mapSize.set(1280, 1280); Object.assign(sun.shadow.camera, { left: -4.2, right: 4.2, top: 4.6, bottom: -3.4, near: .5, far: 22 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sc.add(hemi, sun, sun.target);
    // sets and props are built the first time a view asks for them
    const o = story.labels || {}, MAKE = { heaven, condo, room: bedroom, pop, road, stadium, hell, shout, isla, court, ward, ospital: () => ospital(o.ospital), magic: () => magic(o.sign), board: () => board(o.cards), dark: () => new THREE.Group(), forest: () => { const g = new THREE.Group(); buildStage(g, r, { leaves: 9000, shadow: 1280 }); return g; }, _jeep: () => jeep(o.jeep), _chair: chair, _gas: gas, _dust: dust, _fridge: () => { const g = new THREE.Group(), q = fridge(); q.position.y = -.93; g.add(q); g.door = q.door; return g; } };
    const FR = {}, S = {}, use = n => { if (!MAKE[n]) throw Error('no set called ' + n); return S[n] ??= (() => { const g = MAKE[n](); sc.add(g); return g; })(); };
    const LT = { magic: ['#e2d2ff', '#8a5ab8', 2.0, '#ffeed8', 2.5], hell: ['#ffd2b0', '#a8381c', 2.0, '#ffd0a0', 2.4], dark: ['#e8f1ff', '#cdb88f', .20, '#fff2d8', .12], forest: ['#fff', '#fff', 0, '#fff', 0] }, DAY = ['#e8f1ff', '#cdb88f', 2.15, '#fff2d8', 2.6];
    const X = {}, get = id => X[id] ??= (() => { const who = bare(id); if (!CAST[who]) throw Error('no character called ' + who); const q = buildCharacter(who); sc.add(q.root); if (id.includes('#soul')) { q.halo = halo(.21); q.halo.position.y = who == 'pranses' ? .86 : who == 'magician' ? 1.0 : .70; q.root.getObjectByName('skull').add(q.halo); } q.root.traverse(m => { if (m.isMesh && m.material.isMeshStandardMaterial) { m.material = m.material.clone(); m.userData.e = [m.material.emissive.clone(), m.material.emissiveIntensity]; } }); return q; })();
    const tint = (q, col, k) => q.root.traverse(m => { if (m.userData.e) { m.material.emissive.copy(col ? new THREE.Color(col) : m.userData.e[0]); m.material.emissiveIntensity = col ? k : m.userData.e[1]; } });
    const cam = new THREE.PerspectiveCamera(32, w / h, .1, 140), c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    const HOT = story.gold || /$^/, chunks = l => { const out = []; let q = [], a = 0; const end = () => { if (q.length) out.push([a, q.join(' ')]); q = []; }; l.text.split(/\s+/).forEach((w, i) => { if (q.length && (q.join(' ') + ' ' + w).length > 17) end(); if (!q.length) a = Math.max(0, l.w[i] - .04); q.push(w); if (/[!?.,;:—]"?$/.test(w)) end(); }); end(); return out; };

    return t => {                                      // draw the picture at time t
      let s = PLAN[0]; for (const p of PLAN) if (t >= p.t0 - 1e-6) s = p; const u = t - s.t0; let wi = 0; s.v.forEach((v, i) => { if (u >= v.a - 1e-6) wi = i; }); const v = s.v[wi], q = u - v.a, k = io(q / (v.b - v.a));
      const now = use(v.set); for (const n in S) S[n].visible = S[n] == now; for (const k in FR) for (const g of FR[k]) g.visible = false; const lt = LT[v.set] || DAY; hemi.color.set(lt[0]); hemi.groundColor.set(lt[1]); hemi.intensity = lt[2]; sun.color.set(lt[3]); sun.intensity = lt[4]; sc.fog = now.fog || null;
      if (v.set == 'shout') { now.say(v.word, v.pal); now.at(q); } if (v.set == 'magic') { now.at(t); now.trap.visible = !!v.trap?.(q); } if (v.set == 'hell' || v.set == 'isla' || v.set == 'court') now.at(t); if (v.set == 'stadium') now.at(t, v.party); if (v.set == 'heaven') now.podium.visible = v.podium ?? true;
      if (v.set == 'condo') { now.street.visible = v.street ?? v.cam[0][1] < -8; now.high.visible = !now.street.visible; now.bars.visible = !v.open; }
      if (v.set == 'pop') { const z = (q % .70) / .70, bt = Math.exp(-z * 7) + .7 * Math.exp(-Math.abs(z - .28) * 16); now.heart.scale.setScalar(.80 * (1 + .20 * bt)); now.heart.rotation.z = .05 * Math.sin(q * 23); now.burst.rotation.z = q * .5; now.crack.visible = q > (v.crack ?? 99); }
      if (v.set == 'ward') { now.draw(...(v.door?.(q) || [1, 1])); now.at(v.hit == null ? -1 : q - v.hit); }      // door: t => [how much is drawn, size]; hit: when someone runs into the board
      if (v.set == 'board') { now.burst.rotation.z = q * .3; now.card.forEach((p, i) => { const on = i == v.pick, e = on ? io((q - .15) / .25) : 0; p.scale.setScalar(on ? 1 + .14 * e + .02 * Math.sin(q * 9) * e : 1 - .08 * io(q / .3)); p.position.z = on ? .5 * e : -.35 * io(q / .3); p.rotation.z = on ? .03 * Math.sin(q * 7) * e : 0; }); }
      if (now.arena) for (const a of now.arena) a.fl.forEach((m, i) => m.scale.set(1 + .08 * Math.sin(t * 13 + i), 1 + .16 * Math.sin(t * 11 + i * 2), 1));
      const fx = v.follow?.(q) || 0, j = v.jeep?.(q); if (j) { const J = use('_jeep'); J.visible = true; J.position.set(j.x, 0, j.z || 0); J.rotation.set(0, j.ry || 0, j.rz || 0); J.hood.scale.x = j.hit ? .72 : 1; J.hood.rotation.z = j.hit ? -.10 : 0; J.hood.position.x = j.hit ? 1.92 : 2.05; for (const w of J.wheels) w.rotation.z = -j.x / .4; }
      const cp = v.chair?.(q); if (cp) { const C = use('_chair'); C.visible = true; C.position.set(...cp.p); C.rotation.set(cp.rx || 0, cp.ry || 0, 0); C.ask.visible = !!cp.ask; if (cp.ask) C.at(q); }
      const fr = v.fridge?.(q); if (fr) { const F = use('_fridge'); F.visible = true; F.position.set(...fr.p); F.rotation.set(fr.rx || 0, fr.ry || 0, fr.rz || 0); F.door.rotation.y = -(fr.door || 0); }
      if (v.gas) { const G = use('_gas'); G.visible = true; G.position.set(...v.gas.p); G.at(q - (v.gas.at || 0), v.gas.len, v.gas.up); } if (v.dust) { const D = use('_dust'); D.position.set(...v.dust[1]); D.at(q - v.dust[0]); }
      // fruit: [kind, { n: how many are left on the tray (no n = one loose fruit), p, s, r, h: height of a stool under the tray }]
      const cnt = {}; for (const [kind, f] of v.fruit?.(q) || []) { const tray = f.n != null, key = kind + (tray ? 'T' : ''), i = cnt[key] = (cnt[key] ?? -1) + 1, G = (FR[key] ??= [])[i] ??= (() => { const g = tray ? bilao(kind) : prutas(kind); sc.add(g); return g; })(); G.visible = true; if (tray) { G.show(f.n); G.stool.visible = !!f.h; G.stool.scale.y = f.h || 1; } G.position.set(f.p[0], f.p[1] + (f.h || 0), f.p[2]); G.rotation.set(...(f.r || [0, 0, 0])); G.scale.setScalar(f.s || 1); }
      for (const id in X) { X[id].root.visible = false; if (X[id].luha) X[id].luha.visible = false; } let line = null; for (const key in s.at) { const z = u - s.at[key]; if (z > -.08 && z < L[key].dur + .2) line = [key, z]; }
      for (const [id, seq, px, py, pz, ry = 0, rx = 0, rz = 0] of v.ch(q, v.a)) { const g = get(id); g.root.visible = true; g.root.position.set(px, py, pz); g.root.rotation.set(rx, ry, rz); tint(g, v.angry == id ? '#ff2a10' : id.includes('#soul') ? '#5aa8ff' : null, v.angry == id ? .12 + .30 * io(q / 1.1) : .20); for (const [, m] of seq) if (m == 'HatPop' && !CAST[bare(id)].hat) throw Error(`${id} has no hat, so HatPop cannot play`); if (v.cry == id) { g.luha ??= (() => { const l = luha(); g.root.getObjectByName('skull').add(l); return l; })(); g.luha.visible = true; g.luha.at(q); } const rt = CAST[bare(id)].pep || 1; g.show(cues(seq, q).map(([n, a, w]) => [n, a * rt * (seq.find(e => e[1] == n)?.[2] || 1), w]));
        if (line && (v.talk ? v.talk == id : L[line[0]].who == id)) { const T = L[line[0]], z = line[1], kk = cl(Math.min((z + .1) / .1, (T.dur + .15 - z) / .12)); if (kk > 0) g.speak(mouthAt(T, z), kk, z); } }
      const sh = typeof v.shake == 'function' ? v.shake(q) : v.shake || 0, e = mix(v.cam[0], v.cam[1], k), l = mix(v.cam[2], v.cam[3], k); e[0] += fx; l[0] += fx; cam.fov = v.cam[4]; cam.near = v.near || .1; cam.updateProjectionMatrix(); cam.position.set(e[0] + sh * Math.sin(t * 71), e[1] + sh * Math.sin(t * 93 + 1), e[2]); cam.lookAt(...l); sun.target.position.set(...l); sun.position.set(l[0] + 2.4, l[1] + 4.6, l[2] + 6); r.render(sc, cam); x.globalAlpha = 1; x.drawImage(r.domElement, 0, 0, 1080, 1920);
      const type = (tx, y, fs, col, lw) => { x.font = fs + 'px Anton'; const wd = x.measureText(tx).width; if (wd > 960) x.font = fs * 960 / wd + 'px Anton'; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = lw; x.strokeStyle = '#22060f'; x.strokeText(tx, 0, y); x.fillStyle = col; x.fillText(tx, 0, y); };
      if (line && line[1] >= 0 && !v.title) { const z = line[1], ch = chunks(L[line[0]]); let j = 0; while (j < ch.length - 1 && z >= ch[j + 1][0]) j++; const a = cl((z - ch[j][0]) / .09), m = .86 + .14 * a + .05 * Math.sin(PI * a); x.save(); x.translate(540, 1530); x.scale(m, m); type((story.mask || (s => s))(ch[j][1]).replace(/[,.;:—]+("?)$/, '$1').toUpperCase(), 0, 100, HOT.test(ch[j][1]) ? '#ffd84a' : '#fffdf2', 25); x.restore(); }
      // a big number or word at the top: badge: t => 'text'. It jumps each time it changes
      const bd = v.badge?.(q); if (bd) { let a = q; for (let k = 1; k < 9; k++) if (q - k / 30 >= 0 && v.badge(q - k / 30) != bd) { a = k / 30; break; } const p = cl(a / .10), m = .6 + .4 * p + .22 * Math.sin(PI * cl(a / .22)); x.save(); x.translate(540, 400); x.scale(m, m); x.rotate(-.04); type(bd, 0, bd.length > 3 ? 170 : 300, '#ffd84a', 44); x.restore(); }
      if (v.title && story.title) { const a = cl(t / .10), m = (.8 + .2 * a + .07 * Math.sin(PI * a)) * (1 + .02 * t); x.save(); x.translate(540, 345); x.scale(m, m); x.rotate(-.03); story.title.forEach((tx, i) => type(tx, i * 190, i ? 190 : 150, i ? '#ffd84a' : '#fffdf2', 34)); x.restore(); const e2 = cl((t - (hookEnd - .20)) / .16); if (e2) { x.globalAlpha = e2; x.fillStyle = '#fffdf4'; x.fillRect(0, 0, 1080, 1920); x.globalAlpha = 1; } }
      return c; }; }
  return { TOTAL, hookEnd, events, setup, marks: PLAN.flatMap(s => s.v.map(v => [s.t0 + v.a, s.t0 + v.b, v.broll || s.title ? 1 : 0, v.set])) };
}
