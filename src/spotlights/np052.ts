import type { SpotlightSpec } from '../templates/SpotlightTemplate';
// NOT POSTED: the owner forgot to post this video before kick-off (Milan won 1-0). It does not count; POTW stays 5-1 and the next pick is #7.
import words from '../../video-projects/np-052/vo/words.json';

// NP-052 Pick of the Weekend #7: AC Milan v Parma, MILAN TO WIN. Sun 6 Dec 2026, 2:45 PM ET (19:45Z). Owner's pick.
// Sources: ESPN ita.1 results through 3 Dec (video-projects/wk-1205/form_ita.1.json, table_ita.1.txt): Milan home 2-0, 3-0, 3-2,
// 2-4, 3-1, 5-1 (5-0-1, 18 scored); Milan won last 4 Serie A games (Inter 3-1, Genoa 2-1, Frosinone 5-1, Cagliari 1-0);
// Parma away L L L L W L (1-0-5), 19th on 8 points. Series 5-1 after #6 (Messi). Season 61-30 at render (Sun 6 Dec, Spurs-Arsenal + Juve live).
export const spec: SpotlightSpec = {
  kind: 'spotlight', dir: 'np-052', words,
  topline: 'NINETY PLUS · RECORD 61-30',
  mark: { small: 'PICK OF THE', big: 'WEEKEND', seal: '#7' },
  badge: 'PICK OF THE WEEKEND #7',
  matchup: { h: 'mil', a: 'par', line: 'SERIE A · SUN 2:45 PM ET' },
  scenes: [
    { from: 13, crest: 'mil', glow: 'rgba(251,9,11,0.8)', label: 'MILAN · HOME GAMES', claim: ['MILAN', 'AT', 'SAN SIRO'],
      devices: [
        { kind: 'big', word: 17, value: '5/6', label: 'HOME GAMES WON', top: 700 },
        { kind: 'big', word: 22, value: '18', label: 'HOME GOALS', top: 900 },
      ] },
    { from: 26, crest: 'par', glow: 'rgba(255,220,0,0.6)', label: 'PARMA · AWAY GAMES', claim: ['PARMA', 'LOSE', 'ON THE ROAD'], claimColor: 'red',
      devices: [{ kind: 'form', word: 29, label: 'PARMA · AWAY WINS', results: ['L', 'L', 'L', 'L', 'W', 'L'], top: 700 },
        { kind: 'big', word: 33, value: '19TH', label: 'IN SERIE A', color: 'red', top: 900 }] },
    { from: 38, crest: 'mil', glow: 'rgba(251,9,11,0.8)', label: 'MILAN · LAST 4 SERIE A GAMES', claim: ['MILAN', 'ON A', 'RUN'],
      devices: [{ kind: 'form', word: 39, label: 'MILAN · LAST 4 SERIE A GAMES', results: ['W', 'W', 'W', 'W'], top: 800 }] },
  ],
  reveal: { from: 45, pills: [{ text: 'MILAN TO WIN', word: 46 }] },
  outro: { from: 49, record: { word: 54, label: 'SERIES RECORD', value: '5-1' }, banners: [{ word: 60, text: 'RIDING WITH US? COMMENT' }] },
  emph: ['SEVEN,', 'WORKS.', 'EIGHTEEN.', 'NINETEENTH.', 'ROW.', 'COMMENT'],
};
