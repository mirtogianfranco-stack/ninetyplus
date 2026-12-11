import type { SpotlightSpec } from '../templates/SpotlightTemplate';
import words from '../../video-projects/np-057/vo/words.json';

// NP-057 Pick of the Weekend #7: Internazionale v Torino, INTER TO WIN. Sun 13 Dec 2026, 9:00 AM ET (14:00Z). Owner's pick.
// (Previous #7 (NP-052, Milan) was never posted and does not count.) Sources: ESPN ita.1 through 10 Dec
// (video-projects/wk-1212/form_ita.1.json, table_ita.1.txt): Inter home 4-1, 3-2, 5-3, 3-0, 2-1, 2-0, 4-0 (7-0-0, 23-7);
// Torino away 2-2-3 (2 wins in 7), last 5 L D L L D. Series 5-1. Season 64-33.
export const spec: SpotlightSpec = {
  kind: 'spotlight', dir: 'np-057', words,
  topline: 'NINETY PLUS · RECORD 64-33',
  mark: { small: 'PICK OF THE', big: 'WEEKEND', seal: '#7' },
  badge: 'PICK OF THE WEEKEND #7',
  matchup: { h: 'int', a: 'tor', line: 'SERIE A · SUN 9:00 AM ET' },
  scenes: [
    { from: 12, crest: 'int', glow: 'rgba(0,82,165,0.85)', label: 'INTER · HOME GAMES', claim: ['INTER', 'PERFECT', 'AT HOME'],
      devices: [
        { kind: 'form', word: 17, label: 'INTER · HOME WINS', results: ['W', 'W', 'W', 'W', 'W', 'W', 'W'], top: 700 },
        { kind: 'big', word: 22, value: '23', label: 'HOME GOALS', top: 900 },
      ] },
    { from: 28, crest: 'tor', glow: 'rgba(138,30,3,0.8)', label: 'TORINO · AWAY GAMES', claim: ['TORINO', 'NO WIN', 'IN FIVE'], claimColor: 'red',
      devices: [
        { kind: 'big', word: 31, value: '2/7', label: 'AWAY GAMES WON', color: 'red', top: 700 },
        { kind: 'form', word: 39, label: 'TORINO · LAST 5 WINS', results: ['L', 'D', 'L', 'L', 'D'], top: 900 },
      ] },
  ],
  reveal: { from: 44, pills: [{ text: 'INTER TO WIN', word: 44 }] },
  outro: { from: 47, record: { word: 52, label: 'SERIES RECORD', value: '5-1' }, banners: [{ word: 58, text: 'RIDING WITH US? COMMENT' }] },
  emph: ['SEVEN,', 'PERFECT', 'TWENTY', 'FIVE.', 'WIN.', 'COMMENT'],
};
