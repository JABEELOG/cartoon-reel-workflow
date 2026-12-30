// Example: a 20-second joke. Read this next to docs/STORYBOARD.md.
export default ({ b, word, lerp, io }) => {
  // reusable shots
  const room = (cam, ch, o = {}) => ({ set: 'room', cam, ch, ...o });
  const two = (nanay, juan) => () => [['nanay', nanay, -.55, 0, .1, .45], ['juan', juan, .55, 0, .1, -.45]];
  const road = (o = {}) => ({ set: 'road', cam: [[-1.2, 1.7, 8.6], [-.4, 1.6, 7.0], [0, 1.2, .8], [0, 1.25, .8], 32], ch: t => [['juan', [[0, 'Walk', .45]], lerp(-.9, .5, t / 3), 0, 1.0, 1.0]], ...o });
  return {
    title: ['BAKIT LATE', 'SI JUAN?'],                       // big words over the hook
    gold: /late|nanay|juan|karatula|school|zone|dahan/i,     // caption words that turn gold
    labels: { jeep: ['BIYAHENG ESKWELA', 'ESKWELA'] },
    hook: [{ k: ['hk'], pre: .25, post: 1.2, v: () => [
      [0, road({ cam: [[-1.2, 1.9, 8.6], [-.5, 1.8, 7.4], [-.5, 1.5, .8], [-.4, 1.5, .8], 32], sfx: [[0, 'tick', .8], [.5, 'tick', .8]] })],
      [.95, room([[-.2, 1.7, 5.6], [0, 1.75, 4.7], [0, 1.62, 0], [0, 1.68, 0], 32], () => [['nanay', [[0, 'Rage']], 0, 0, 0]], { angry: 'nanay', sfx: [[0, 'sting', 1]] })],
      [1.8, { set: 'forest', cam: [[.6, 1.6, 5.8], [.2, 1.6, 4.9], [0, 1.5, 0], [0, 1.55, 0], 32], ch: () => [['juan', [[0, 'Taunt']], 0, 0, 0]] }]] }],
    shots: [
      { k: ['n1'], pre: .1, post: .3, v: (T, W) => [
        [0, b(road({ sfx: [[.1, 'chime', .4]] }))],
        [W('n1', 'kaya'), room([[1.0, 1.7, 7.2], [.4, 1.6, 6.0], [0, 1.2, 0], [0, 1.25, 0], 32], t => [['nanay', [[0, 'Idle']], -.55, 0, .1, .6], ['juan', [[0, 'Walk'], [.9, 'Startled']], lerp(1.9, .55, io(t / .9)), 0, .1, -.6]])]] },
      { k: ['m1'], pre: .05, post: .25, v: (T, W) => [
        [0, room([[-.3, 1.55, 4.8], [-.1, 1.55, 3.8], [0, 1.4, 0], [0, 1.42, 0], 31], () => [['nanay', [[0, 'Rage']], 0, 0, 0]], { angry: 'nanay' })],
        [W('m1', 'ngayon'), word('LATE!', 'RED', { sfx: [[0, 'bleep', .5]] })]] },
      { k: ['j1'], pre: .05, post: .3, v: (T, W) => [
        [0, room([[.4, 1.4, 4.8], [.2, 1.4, 4.0], [0, 1.3, 0], [0, 1.32, 0], 31], () => [['juan', [[0, 'Scratch']], 0, 0, 0]])],
        [W('j1', 'karatula'), b(road({ sfx: [[.1, 'ting', .8]] }))]] },
      { k: ['m2'], pre: .05, post: .25, v: () => [[0, room([[-1.0, 1.6, 6.4], [-.5, 1.6, 5.6], [0, 1.25, 0], [0, 1.25, 0], 32], two([[0, 'Point']], [[0, 'Idle']]))]] },
      { k: ['j2'], pre: .05, post: .5, v: (T, W) => [
        [0, room([[.2, 1.5, 4.4], [0, 1.52, 3.5], [0, 1.4, 0], [0, 1.44, 0], 31], () => [['juan', [[-.3, 'Taunt']], 0, 0, 0]])],
        [W('j2', 'dahan-dahan'), b(road({ talk: 'juan', cam: [[-.8, 1.5, 7.2], [0, 1.45, 6.2], [-.4, 1.2, 1], [0, 1.25, 1], 32] }))]] },
      { k: ['n2'], pre: .1, post: 2.0, v: (T, W) => [
        [0, room([[-.2, 1.55, 4.6], [0, 1.6, 3.0], [0, 1.45, 0], [0, 1.5, 0], 31], () => [['nanay', [[0, 'Startled', .8]], 0, 0, 0]])],
        [T('n2', 1) + .15, word('PALUSOT!', 'GOLD', { sfx: [[0, 'fanfare', .9]] })],
        [T('n2', 1) + 1.05, { set: 'stadium', party: 1, bed: 'crowd', cam: [[-.4, 1.5, 7.6], [.2, 1.6, 6.6], [0, 1.9, 0], [0, 1.95, 0], 32], ch: () => [['juan', [[0, 'Cheer']], 0, .85, .1]], sfx: [[0, 'cheer', 1]] }]] }
    ]
  };
};
