import type { CardSpec } from '../templates/CardTemplate';
import words from '../../video-projects/np-051/vo/words.json';

// NP-051 Best of the Rest, 5-6 Dec 2026 (owner's picks). Sources: ESPN results through 3 Dec (video-projects/wk-1205):
// Leipzig home 5-0-0 (3-0, 5-0, 6-0, 4-0, 5-2 = 23-2); Juventus home 2-0, 1-1, 2-0, 0-3, 2-0, 4-0 (4 clean sheets in 6);
// Real Madrid away totals 3, 1, 5, 3, 3, 3, 3, 4 (3+ in 7 of 8). Kick-offs ESPN: Sat 14:30Z = 9:30 AM EST, Sun 15:15Z = 10:15 AM,
// Sun 17:00Z = 12:00 PM. Leipzig plays Saturday morning: post Friday evening.
export const spec: CardSpec = {
  dir: 'np-051',
  words,
  title: ['BEST OF', 'THE REST'],
  tag: 'GER · ITA · ESP',
  record: '61-26',
  fan: { left: { crest: 'rbl' }, right: { crest: 'rma' }, centers: ['juv', 'ath'], glows: ['rgba(221,1,63,0.8)', 'rgba(254,190,16,0.7)'] },
  picks: [
    {
      from: 9, h: 'rbl', a: 'mai', time: 'SAT 9:30 AM', hero: { crest: 'rbl', glow: 'rgba(221,1,63,0.85)' },
      claim: ['LEIPZIG', 'PERFECT', 'AT HOME'], pill: 'LEIPZIG TO WIN', pillWord: 20,
      devices: [
        { kind: 'form', word: 12, label: 'LEIPZIG · HOME GAMES', results: ['W', 'W', 'W', 'W', 'W'], top: 960 },
        { kind: 'big', word: 17, value: '23-2', label: 'HOME GOALS FOR AND AGAINST', color: 'green' },
      ],
    },
    {
      from: 23, h: 'juv', a: 'udi', time: 'SUN 12:00 PM', hero: { crest: 'juv', glow: 'rgba(240,240,240,0.75)' },
      claim: ['JUVE', 'SHUT THE', 'DOOR'], pill: 'JUVENTUS TO WIN', pillWord: 33,
      devices: [{ kind: 'big', word: 26, value: '4/6', label: 'HOME CLEAN SHEETS', color: 'gold' }],
    },
    {
      from: 36, h: 'ath', a: 'rma', time: 'SUN 10:15 AM', hero: { crest: 'rma', glow: 'rgba(254,190,16,0.75)' },
      claim: ['MADRID', 'AWAY', 'GAMES GO OFF'], pill: '3+ GOALS', pillWord: 53, row: 'ATHLETIC v MADRID 3+ GOALS',
      devices: [
        { kind: 'form', word: 40, label: '3+ GOALS · MADRID AWAY GAMES', results: ['✓', '✗', '✓', '✓', '✓', '✓', '✓', '✓'], top: 960 },
        { kind: 'big', word: 45, value: '7/8', label: 'AWAY GAMES WITH 3+ GOALS', color: 'green' },
      ],
    },
  ],
  outroWord: 56,
  commentWord: 60,
  tints: ['#5a0a1a', '#1a1a1a', '#4a3a0a', '#5a0a1a'],
  emph: ['LEIPZIG.', 'FIVE', 'FOUR', 'SEVEN', 'COMMENT'],
};
