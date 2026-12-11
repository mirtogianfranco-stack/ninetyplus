import type { CardSpec } from '../templates/CardTemplate';
import words from '../../video-projects/np-056/vo/words.json';

// NP-056 Best of the Rest, 12-13 Dec 2026 (owner's picks). Sources: ESPN results through 10 Dec (video-projects/wk-1212):
// Getafe away 0-1-6, 0 goals in 7 (3-0, 1-0, 1-0, 3-0, 4-0, 2-0, 0-0); Lazio home totals 1, 4, 4, 3, 3, 3, 4 (3+ in 6/7),
// Roma 19 away goals; Vancouver won last 6 (29 Oct - 6 Dec incl. playoffs), 50 home goals (13-2-4, table_usa.1.txt).
// Kick-offs ESPN: Sun 11:30Z = 6:30 AM EST (Lazio-Roma), Sun 17:30Z = 12:30 PM (Sociedad-Getafe), Sun 02:00Z = Sat 9:00 PM
// (Vancouver-St. Louis, MLS playoffs; extra time counts, a shootout does not).
export const spec: CardSpec = {
  dir: 'np-056',
  words,
  title: ['BEST OF', 'THE REST'],
  tag: 'ESP · ITA · MLS',
  record: '64-33',
  fan: { left: { crest: 'rso' }, right: { crest: 'van' }, centers: ['laz', 'rom'], glows: ['rgba(0,103,177,0.8)', 'rgba(0,32,91,0.8)'] },
  picks: [
    {
      from: 12, h: 'rso', a: 'get', time: 'SUN 12:30 PM', hero: { crest: 'rso', glow: 'rgba(0,103,177,0.85)' },
      claim: ['GETAFE', 'CAN\'T SCORE', 'AWAY'], claimColor: 'red', pill: 'SOCIEDAD TO WIN', pillWord: 25, row: 'REAL SOCIEDAD TO WIN',
      devices: [{ kind: 'big', word: 22, value: '0', label: 'GETAFE GOALS IN 7 AWAY GAMES', color: 'red' }],
    },
    {
      from: 29, h: 'laz', a: 'rom', time: 'SUN 6:30 AM', hero: { crest: 'laz', glow: 'rgba(135,206,235,0.8)' },
      claim: ['THE ROME', 'DERBY', 'GOES OFF'], pill: '3+ GOALS', pillWord: 51, row: 'LAZIO v ROMA 3+ GOALS',
      devices: [
        { kind: 'form', word: 32, label: '3+ GOALS · LAZIO HOME GAMES', results: ['✗', '✓', '✓', '✓', '✓', '✓', '✓'], top: 960 },
        { kind: 'big', word: 44, value: '19', label: 'ROMA AWAY GOALS', color: 'gold' },
      ],
    },
    {
      from: 54, h: 'van', a: 'stl', time: 'SAT 9:00 PM', hero: { crest: 'van', glow: 'rgba(155,203,235,0.8)' },
      claim: ['VANCOUVER', 'WON', 'SIX STRAIGHT'], pill: 'WHITECAPS TO WIN', pillWord: 69,
      devices: [
        { kind: 'form', word: 57, label: 'VANCOUVER · LAST 6 GAMES', results: ['W', 'W', 'W', 'W', 'W', 'W'], top: 960 },
        { kind: 'big', word: 63, value: '50', label: 'HOME GOALS THIS SEASON', color: 'green' },
      ],
    },
  ],
  outroWord: 72,
  commentWord: 76,
  tints: ['#0a2a5a', '#0a2a5a', '#0a3a5a', '#0a1a3a', '#0a2a5a'],
  emph: ['SCORED', 'ZERO', 'SIX', 'NINETEEN', 'FIFTY', 'COMMENT'],
};
