import type { CardSpec } from '../templates/CardTemplate';
import words from '../../video-projects/np-048/vo/words.json';

// NP-048 Midweek Premier League card, Wed 2 / Thu 3 Dec 2026 (owner's picks). Sources: ESPN eng.1 through 30 Nov
// (video-projects/wk-1201/form_eng.1.json, table_eng.1.txt): Sunderland away 0-2-4 (2-1 L, 1-1, 5-3 L, 2-0 L, 3-1 L, 0-0);
// Liverpool 4-0 Man Utd at Anfield 22 Nov; Palace 30 conceded (most); Chelsea home games 4-3, 2-2, 5-1, 0-2, 2-0, 1-4 (26 goals in 6);
// Fulham away 4 scored in 6; Brighton 26 scored (most); Bournemouth scored in 11 of 12. Kick-offs ESPN: Wed 19:30Z / 20:15Z =
// 2:30 / 3:15 PM EST, Thu 20:00Z = 3:00 PM. Data note given to owner: BTTS in only 2/6 Bournemouth home, 1/6 Brighton away.
export const spec: CardSpec = {
  dir: 'np-048',
  words,
  title: ['MIDWEEK', 'CARD'],
  tag: 'PREMIER LEAGUE',
  record: '58-25',
  fan: { left: { crest: 'liv' }, right: { crest: 'bha' }, centers: ['che', 'tot'], glows: ['rgba(200,16,46,0.8)', 'rgba(0,87,184,0.75)'] },
  picks: [
    {
      from: 8, h: 'liv', a: 'sun', time: 'WED 2:30 PM', hero: { crest: 'liv', glow: 'rgba(200,16,46,0.85)' },
      claim: ['SUNDERLAND', 'NO AWAY', 'WINS'], claimColor: 'red', pill: 'LIVERPOOL TO WIN', pillWord: 24,
      devices: [
        { kind: 'form', word: 11, label: 'SUNDERLAND · AWAY GAMES', results: ['L', 'D', 'L', 'L', 'L', 'D'], top: 960 },
        { kind: 'big', word: 20, value: '4-0', label: 'LIVERPOOL v UNITED · 22 NOV', color: 'green' },
      ],
    },
    {
      from: 27, h: 'che', a: 'cry', time: 'WED 2:30 PM', hero: { crest: 'cry', glow: 'rgba(27,69,143,0.85)' },
      claim: ['PALACE', 'CAN\'T', 'DEFEND'], claimColor: 'red', pill: '3+ GOALS', pillWord: 49, row: 'CHELSEA v PALACE 3+ GOALS',
      devices: [
        { kind: 'big', word: 31, value: '30', label: 'PALACE GOALS CONCEDED · MOST', color: 'red' },
        { kind: 'form', word: 42, label: '3+ GOALS · CHELSEA HOME GAMES', results: ['✓', '✓', '✓', '✗', '✗', '✓'], top: 960 },
      ],
    },
    {
      from: 52, h: 'tot', a: 'ful', time: 'THU 3:00 PM', hero: { crest: 'tot', glow: 'rgba(255,255,255,0.9)' },
      claim: ['FULHAM', 'CAN\'T SCORE', 'AWAY'], claimColor: 'red', pill: 'SPURS WIN OR DRAW', pillWord: 62,
      devices: [{ kind: 'big', word: 55, value: '4', label: 'FULHAM GOALS IN 6 AWAY GAMES', color: 'red' }],
    },
    {
      from: 65, h: 'bou', a: 'bha', time: 'WED 3:15 PM', hero: { crest: 'bha', glow: 'rgba(0,87,184,0.85)' },
      claim: ['GOALS', 'AT BOTH', 'ENDS'], pill: 'BOTH TEAMS SCORE', pillWord: 86, row: 'BOU v BRIGHTON BOTH SCORE',
      devices: [
        { kind: 'big', word: 68, value: '26', label: 'BRIGHTON GOALS · MOST', color: 'gold', top: 680 },
        { kind: 'big', word: 80, value: '11', label: 'OF 12 GAMES · BOURNEMOUTH SCORED', color: 'green', top: 880 },
      ],
    },
  ],
  outroWord: 89,
  commentWord: 93,
  tints: ['#5a0a0a', '#5a0a0a', '#0a2a5a', '#2a2a3a', '#0a2a5a'],
  emph: ['CITY.', 'FOUR', 'THIRTY', 'FOUR', 'TWENTY', 'COMMENT'],
};
