import type { CardSpec } from '../templates/CardTemplate';
import words from '../../video-projects/np-053/vo/words.json';

// NP-053 Champions League card, matchday 6 (Tue 8 / Wed 9 Dec 2026), owner's picks. Sources: ESPN uefa.champions MD1-5
// (video-projects/ucl-md6/form_ucl.json, table_ucl.txt, scorers_ucl.txt): PSG games 6-1, 2-4, 4-2, 0-6, 2-2 (3+ in 5/5, 22 scored);
// Slavia L L D L L (0-1-4); Mbappe 6 goals, scored in 5 of 5; Porto L L L W W, Liverpool home 2-0-0.
// Kick-offs ESPN: 20:00Z = 3:00 PM EST. Season 63-30 (POTW #7 unposted, not counted).
export const spec: CardSpec = {
  dir: 'np-053',
  words,
  title: ['CHAMPIONS', 'LEAGUE'],
  tag: 'MATCHDAY 6',
  record: '63-30',
  fan: { left: { crest: 'psg' }, right: { crest: 'rma' }, centers: ['bay', 'liv'], glows: ['rgba(0,65,112,0.8)', 'rgba(254,190,16,0.7)'] },
  picks: [
    {
      from: 11, h: 'avl', a: 'psg', time: 'TUE 3:00 PM', hero: { crest: 'psg', glow: 'rgba(0,65,112,0.85)' },
      claim: ['PARIS', 'GAMES', 'GO OFF'], pill: '3+ GOALS', pillWord: 27, row: 'VILLA v PSG 3+ GOALS',
      devices: [
        { kind: 'form', word: 13, label: '3+ GOALS · PSG GAMES IN EUROPE', results: ['✓', '✓', '✓', '✓', '✓'], top: 960 },
        { kind: 'big', word: 19, value: '22', label: 'PSG GOALS IN 5 GAMES', color: 'green' },
      ],
    },
    {
      from: 30, h: 'bay', a: 'sla', time: 'TUE 3:00 PM', hero: { crest: 'bay', glow: 'rgba(220,5,45,0.85)' },
      claim: ['SLAVIA', 'WINLESS', 'IN EUROPE'], claimColor: 'red', pill: 'BAYERN TO WIN', pillWord: 37,
      devices: [{ kind: 'form', word: 32, label: 'SLAVIA PRAGUE · CHAMPIONS LEAGUE', results: ['L', 'L', 'D', 'L', 'L'] }],
    },
    {
      from: 40, h: 'ars', a: 'rma', time: 'WED 3:00 PM', hero: { crest: 'rma', glow: 'rgba(254,190,16,0.8)' },
      claim: ['MBAPPÉ', 'SCORES', 'EVERY GAME'], pill: 'MBAPPÉ TO SCORE', pillWord: 50, row: 'KYLIAN MBAPPÉ TO SCORE',
      devices: [
        { kind: 'form', word: 44, label: 'MBAPPÉ · CHAMPIONS LEAGUE GAMES', results: ['✓', '✓', '✓', '✓', '✓'], top: 960 },
        { kind: 'big', word: 46, value: '6', label: 'CHAMPIONS LEAGUE GOALS', color: 'gold' },
      ],
    },
    {
      from: 53, h: 'liv', a: 'por', time: 'WED 3:00 PM', hero: { crest: 'liv', glow: 'rgba(200,16,46,0.85)' },
      claim: ['PORTO', 'LOSE', 'IN EUROPE'], claimColor: 'red', pill: 'LIVERPOOL TO WIN', pillWord: 66,
      devices: [{ kind: 'big', word: 62, value: '3/5', label: 'GAMES PORTO HAVE LOST', color: 'red' }],
    },
  ],
  outroWord: 69,
  commentWord: 73,
  tints: ['#0a2a5a', '#0a2a5a', '#5a0a1a', '#4a3a0a', '#5a0a0a', '#0a2a5a'],
  emph: ['EVERY', 'FIVE', 'WON', 'ALL', 'THREE', 'COMMENT'],
};
