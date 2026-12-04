import type { CardSpec } from '../templates/CardTemplate';
import words from '../../video-projects/np-050/vo/words.json';

// NP-050 Premier League card, Sat 5 / Sun 6 Dec 2026 (owner's picks). Sources: ESPN eng.1 through 3 Dec
// (video-projects/wk-1205/form_eng.1.json, table_eng.1.txt): Palace lost last 7 (Brighton 5-0 ... Chelsea 2-1), 32 conceded (most),
// bottom; Sunderland away 0-2-5 (L D L L L D L); Spurs home totals 2,0,5,4,2,2,2 (2 or fewer in 5/7); Arsenal away totals
// 1,2,3,1,1,4,2 (5/7), Arsenal 10 conceded in 13. Kick-offs ESPN: Sat 15:00Z = 10:00 AM EST, Sun 14:00Z = 9:00 AM, 16:30Z = 11:30 AM.
export const spec: CardSpec = {
  dir: 'np-050',
  words,
  title: ['WEEKEND', 'CARD'],
  tag: 'PREMIER LEAGUE',
  record: '61-26',
  fan: { left: { crest: 'avl' }, right: { crest: 'new' }, centers: ['tot', 'ars'], glows: ['rgba(103,14,54,0.8)', 'rgba(240,240,240,0.6)'] },
  picks: [
    {
      from: 14, h: 'avl', a: 'cry', time: 'SAT 10:00 AM', hero: { crest: 'avl', glow: 'rgba(149,191,229,0.8)' },
      claim: ['PALACE', 'LOST', '7 IN A ROW'], claimColor: 'red', pill: 'VILLA TO WIN', pillWord: 27,
      devices: [
        { kind: 'form', word: 17, label: 'PALACE · LAST 7 GAMES', results: ['L', 'L', 'L', 'L', 'L', 'L', 'L'], top: 960 },
        { kind: 'big', word: 23, value: '32', label: 'GOALS CONCEDED · MOST', color: 'red' },
      ],
    },
    {
      from: 31, h: 'new', a: 'sun', time: 'SUN 9:00 AM', hero: { crest: 'new', glow: 'rgba(240,240,240,0.75)' },
      claim: ['SUNDERLAND', 'NO AWAY', 'WINS'], claimColor: 'red', pill: 'NEWCASTLE WIN OR DRAW', pillWord: 38,
      devices: [{ kind: 'form', word: 34, label: 'SUNDERLAND · AWAY GAMES', results: ['L', 'D', 'L', 'L', 'L', 'D', 'L'] }],
    },
    {
      from: 42, h: 'tot', a: 'ars', time: 'SUN 11:30 AM', hero: { crest: 'ars', glow: 'rgba(239,1,7,0.8)' },
      claim: ['NORTH', 'LONDON', 'DERBY'], pill: '2 GOALS OR FEWER', pillWord: 63, row: 'SPURS v ARSENAL 2 GOALS MAX',
      devices: [
        { kind: 'form', word: 45, label: 'SPURS HOME · 2 GOALS OR FEWER', results: ['✓', '✓', '✗', '✗', '✓', '✓', '✓'], top: 720 },
        { kind: 'form', word: 55, label: 'ARSENAL AWAY · 2 GOALS OR FEWER', results: ['✓', '✓', '✗', '✓', '✓', '✗', '✓'], top: 900 },
      ],
    },
  ],
  outroWord: 67,
  commentWord: 71,
  tints: ['#3a0a2a', '#3a0a2a', '#1a1a1a', '#5a0a0a', '#3a0a2a'],
  emph: ['WORST', 'SEVEN', 'SEASON.', 'FIVE', 'COMMENT'],
};
