import type { SpotlightSpec } from '../templates/SpotlightTemplate';
import words from '../../video-projects/np-060/vo/words.json';

// NP-060 Pick of the Weekend #8: Crystal Palace v Arsenal, ARSENAL TO WIN. Sun 27 Dec 2026, 2:00 PM ET (19:00Z). Owner's pick.
// Sources: football-data.co.uk E0 2026/27 + ESPN top-up through 20 Dec: table Arsenal 1st (37 pts, 16 games), Palace 18th (12);
// Arsenal away W W L W W D D D (4-3-1, lost 1 of 8); Palace home L L W L L L W (2-0-5, lost 5 of 7). Model (chat only): Arsenal win
// 65/60, win or draw 85/85. Series 5-2. Season 70-34.
export const spec: SpotlightSpec = {
  kind: 'spotlight', dir: 'np-060', words,
  topline: 'NINETY PLUS · RECORD 70-34',
  mark: { small: 'PICK OF THE', big: 'WEEKEND', seal: '#8' },
  badge: 'PICK OF THE WEEKEND #8',
  matchup: { h: 'cry', a: 'ars', line: 'PREMIER LEAGUE · SUN 2:00 PM ET' },
  hook: ['THE LEADERS', 'HIT THE ROAD'],
  scenes: [
    { from: 12, crest: 'ars', glow: 'rgba(239,1,7,0.85)', label: 'ARSENAL · AWAY GAMES', claim: ['ARSENAL', 'TOP OF', 'THE LEAGUE'],
      devices: [
        { kind: 'big', word: 14, value: '1ST', label: 'PREMIER LEAGUE', top: 700 },
        { kind: 'form', word: 19, label: 'ARSENAL · AWAY GAMES', results: ['W', 'W', 'L', 'W', 'W', 'D', 'D', 'D'], top: 900 },
      ] },
    { from: 29, crest: 'cry', glow: 'rgba(27,69,143,0.85)', label: 'PALACE · HOME GAMES', claim: ['PALACE', 'LOSING', 'AT HOME'], claimColor: 'red',
      devices: [
        { kind: 'big', word: 33, value: '5/7', label: 'HOME GAMES LOST', color: 'red', top: 700 },
        { kind: 'form', word: 35, label: 'PALACE · HOME GAMES', results: ['L', 'L', 'W', 'L', 'L', 'L', 'W'], top: 900 },
      ] },
  ],
  reveal: { from: 41, pills: [{ text: 'ARSENAL TO WIN', word: 41 }] },
  outro: { from: 44, record: { word: 49, label: 'SERIES RECORD', value: '5-2' }, banners: [{ word: 52, text: 'RIDING WITH US? COMMENT' }] },
  emph: ['EIGHT,', 'TOP', 'FIVE', 'WIN.', 'COMMENT'],
};
