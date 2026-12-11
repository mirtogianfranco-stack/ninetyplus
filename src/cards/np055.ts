import type { CardSpec } from '../templates/CardTemplate';
import words from '../../video-projects/np-055/vo/words.json';

// NP-055 Premier League card, Sun 13 Dec 2026 (owner's picks). Sources: ESPN eng.1 through 10 Dec (video-projects/wk-1212/form_eng.1.json,
// table_eng.1.txt): Bournemouth away 2-1, 2-2, 5-1, 0-3, 1-2, 1-2 (3+ in 6/6); Palace 35 conceded (most), home 1-4, 2-3, 3-1, 0-2,
// 1-3, 2-3 (3+ in 5/6); Brighton home 4-0, 1-1, 3-0, 5-0, 2-0, 0-1 (2 conceded in 6). Kick-offs ESPN: Sun 14:00Z = 9:00 AM EST,
// 19:00Z = 2:00 PM.
export const spec: CardSpec = {
  dir: 'np-055',
  words,
  title: ['WEEKEND', 'CARD'],
  tag: 'PREMIER LEAGUE',
  record: '64-33',
  fan: { left: { crest: 'ars' }, right: { crest: 'bha' }, centers: ['bou', 'cry'], glows: ['rgba(239,1,7,0.8)', 'rgba(0,87,184,0.75)'] },
  picks: [
    {
      from: 13, h: 'ars', a: 'bou', time: 'SUN 9:00 AM', hero: { crest: 'bou', glow: 'rgba(218,41,28,0.85)' },
      claim: ['BOURNEMOUTH', 'AWAY GAMES', 'GO OFF'], pill: '3+ GOALS', pillWord: 28, row: 'ARSENAL v BOU 3+ GOALS',
      devices: [
        { kind: 'form', word: 15, label: '3+ GOALS · BOURNEMOUTH AWAY', results: ['✓', '✓', '✓', '✓', '✓', '✓'], top: 960 },
        { kind: 'big', word: 21, value: '6/6', label: 'AWAY GAMES WITH 3+ GOALS', color: 'green' },
      ],
    },
    {
      from: 31, h: 'cry', a: 'mun', time: 'SUN 2:00 PM', hero: { crest: 'cry', glow: 'rgba(27,69,143,0.85)' },
      claim: ['PALACE', 'CAN\'T', 'DEFEND'], claimColor: 'red', pill: '3+ GOALS', pillWord: 57, row: 'PALACE v UNITED 3+ GOALS',
      devices: [
        { kind: 'big', word: 35, value: '35', label: 'GOALS CONCEDED · MOST', color: 'red' },
        { kind: 'form', word: 47, label: '3+ GOALS · PALACE HOME GAMES', results: ['✓', '✓', '✓', '✗', '✓', '✓'], top: 960 },
      ],
    },
    {
      from: 60, h: 'bha', a: 'eve', time: 'SUN 9:00 AM', hero: { crest: 'bha', glow: 'rgba(0,87,184,0.85)' },
      claim: ['BRIGHTON', 'BARELY', 'CONCEDE'], pill: 'BRIGHTON WIN OR DRAW', pillWord: 69,
      devices: [{ kind: 'big', word: 63, value: '2', label: 'GOALS CONCEDED IN 6 HOME GAMES', color: 'green' }],
    },
  ],
  outroWord: 73,
  commentWord: 77,
  tints: ['#5a0a0a', '#5a0a0a', '#0a2a5a', '#0a2a5a', '#5a0a0a'],
  emph: ['WORST', 'EVERY', 'THIRTY', 'TWO', 'COMMENT'],
};
