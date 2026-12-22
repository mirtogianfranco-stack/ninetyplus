import type { CardSpec } from '../templates/CardTemplate';
import words from '../../video-projects/np-059/vo/words.json';

// NP-059 Premier League card, Boxing Day weekend 26-27 Dec 2026 (owner's picks). Sources: football-data.co.uk E0 2026/27 + ESPN
// top-up through 20 Dec (tools/model.py data): Brentford away 1-1, 2-2, 2-2, 1-1, 2-0 L, 0-4 W, 0-2 W (2-4-1, lost 1 of 7);
// Everton home W D W L W D D (lost 1 of 7); Sunderland away L D L L L D L W (lost 5 of 8); Forest away D W L D L L D D (1 win in 8).
// Kick-offs ESPN: Sat 26 Dec 15:00Z = 10:00 AM ET; Sun 27 Dec 16:30Z = 11:30 AM ET. Model (chat only): Brentford W/D 78/75,
// Everton W/D 78/75, United to win 45/45.
export const spec: CardSpec = {
  dir: 'np-059',
  words,
  title: ['BOXING DAY', 'CARD'],
  tag: 'PREMIER LEAGUE',
  record: '70-34',
  fan: { left: { crest: 'bre' }, right: { crest: 'eve' }, centers: ['mun', 'nfo'], glows: ['rgba(227,6,19,0.8)', 'rgba(39,68,136,0.8)'] },
  picks: [
    {
      from: 10, h: 'ips', a: 'bre', time: 'SAT 10:00 AM', hero: { crest: 'bre', glow: 'rgba(227,6,19,0.85)' },
      claim: ['BRENTFORD', 'HARD TO', 'BEAT'], pill: 'BRENTFORD WIN OR DRAW', pillWord: 21,
      devices: [
        { kind: 'big', word: 12, value: '1/7', label: 'AWAY GAMES LOST', color: 'green' },
        { kind: 'form', word: 16, label: 'BRENTFORD · AWAY GAMES', results: ['D', 'D', 'D', 'D', 'L', 'W', 'W'], top: 960 },
      ],
    },
    {
      from: 25, h: 'eve', a: 'sun', time: 'SAT 10:00 AM', hero: { crest: 'eve', glow: 'rgba(39,68,136,0.85)' },
      claim: ['EVERTON', 'SOLID', 'AT HOME'], pill: 'EVERTON WIN OR DRAW', pillWord: 43,
      devices: [
        { kind: 'big', word: 27, value: '1/7', label: 'HOME GAMES LOST', color: 'green' },
        { kind: 'form', word: 34, label: 'SUNDERLAND · AWAY GAMES', results: ['L', 'D', 'L', 'L', 'L', 'D', 'L', 'W'], top: 960 },
      ],
    },
    {
      from: 47, h: 'mun', a: 'nfo', time: 'SUN 11:30 AM', hero: { crest: 'nfo', glow: 'rgba(221,0,0,0.8)' },
      claim: ['FOREST', "CAN'T WIN", 'AWAY'], claimColor: 'red', pill: 'UNITED TO WIN', pillWord: 57,
      devices: [
        { kind: 'big', word: 50, value: '1/8', label: 'FOREST AWAY WINS', color: 'red' },
        { kind: 'form', word: 54, label: 'FOREST · AWAY GAMES', results: ['D', 'W', 'L', 'D', 'L', 'L', 'D', 'D'], top: 960 },
      ],
    },
  ],
  outroWord: 61,
  commentWord: 65,
  hook: ['TWO TEAMS THAT', 'HARDLY EVER LOSE'],
  tints: ['#5a0a0a', '#5a0a0a', '#0a2a5a', '#5a0a0a', '#5a0a0a'],
  emph: ['HARDLY', 'LOSE.', 'COMMENT'],
};
