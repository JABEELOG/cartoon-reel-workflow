// Guide: docs/STORYBOARD.md. Full example: examples/school-zone/story.js
export default ({ b, word, lerp, io }) => ({
  title: ['FIRST ROW', 'SECOND ROW'],
  gold: /script/i,
  hook: [{ k: ['hk'], pre: .2, post: .8, v: () => [
    [0, { set: 'road', cam: [[-.2, 1.7, 5.6], [0, 1.75, 4.7], [0, 1.62, 0], [0, 1.68, 0], 32], ch: () => [['juan', [[0, 'Startled']], 0, 0, 0]], sfx: [[0, 'sting', .8]] }]] }],
  shots: [
    { k: ['n1'], pre: .1, post: .6, v: (T, W) => [
      [0, { set: 'road', cam: [[-1.2, 1.7, 8.6], [-.4, 1.6, 7], [0, 1.2, .8], [0, 1.25, .8], 32], ch: t => [['juan', [[0, 'Walk', .5]], lerp(-.8, .6, t / 3), 0, 1, 1]] }],
      [W('n1', 'exactly'), word('WOW!', 'GOLD', { sfx: [[0, 'ting', .8]] })]] }
  ]
});
