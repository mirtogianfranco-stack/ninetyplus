import type { CardSpec } from '../templates/CardTemplate';
import words from '../../video-projects/np-054/vo/words.json';

// NP-054 Euro 2028 qualifying draw: 4 storylines (news Short, no picks; record shown is the season record 64-33).
// Sources: UEFA "UEFA EURO 2028 qualifying draw made" (6 Dec 2026, Belfast); AP via ABC News (Spain's path, Italy's group,
// Bosnia won a 2026 World Cup playoff in March); Irish News (England: win v Norway -> Sweden, Romania, Belarus; lose -> Serbia,
// Israel, Estonia); Wikipedia "UEFA Euro 2028 qualifying" (hosts England, Republic of Ireland, Scotland, Wales; Spain/France
// winner -> A, loser -> B; Norway/England winner -> E, loser -> D); AP/UEFA: two places reserved for co-hosts who do not
// qualify directly; first matchday 26 March 2027.
export const spec: CardSpec = {
  dir: 'np-054',
  words,
  title: ['EURO', '2028'],
  tag: 'QUALIFYING DRAW',
  record: '64-33',
  badge: 'STORY',
  commentText: 'GROUP OF DEATH?',
  fan: { left: { crest: 'eng' }, right: { crest: 'esp' }, centers: ['fra', 'ita'], glows: ['rgba(255,255,255,0.6)', 'rgba(198,11,30,0.75)'] },
  picks: [
    {
      from: 7, h: 'eng', a: 'nor', time: '', hero: { crest: 'eng', glow: 'rgba(255,255,255,0.7)' },
      claim: ['ENGLAND', 'WAIT ON', 'NORWAY'], pill: 'MARCH DECIDES', pillWord: 16, row: 'ENGLAND: NORWAY DECIDES',
      devices: [
        { kind: 'chips', word: 20, items: [{ text: 'WIN', tag: 'GROUP E' }, { text: 'SWEDEN', crest: 'swe' }, { text: 'ROMANIA', crest: 'rou' }, { text: 'BELARUS', crest: 'blr' }], top: 700 },
        { kind: 'chips', word: 27, items: [{ text: 'LOSE', tag: 'GROUP D' }, { text: 'SERBIA', crest: 'srb' }, { text: 'ISRAEL', crest: 'isr' }, { text: 'ESTONIA', crest: 'est' }], top: 900 },
      ],
    },
    {
      from: 35, h: 'esp', a: 'fra', time: '', hero: { crest: 'fra', glow: 'rgba(0,85,164,0.8)' },
      claim: ['SPAIN v FRANCE', 'DECIDES', 'TWO GROUPS'], pill: 'LOSER MEETS IRELAND', pillWord: 51, row: 'SPAIN v FRANCE: 2 GROUPS',
      devices: [{ kind: 'big', word: 45, value: '1', label: 'GAME DECIDES 2 GROUPS', color: 'gold' }],
    },
    {
      from: 55, h: 'ita', a: 'bih', time: '', hero: { crest: 'ita', glow: 'rgba(0,82,165,0.8)' },
      claim: ['ITALY', 'GET A', 'GROUP OF FIVE'], pill: 'BOSNIA IN THE WAY', pillWord: 71, row: 'ITALY: BOSNIA IN THE WAY',
      devices: [{ kind: 'chips', word: 62, items: [{ text: 'BOSNIA', crest: 'bih' }, { text: 'ALBANIA', crest: 'alb' }, { text: 'FINLAND', crest: 'fin' }, { text: 'ANDORRA', crest: 'and' }], top: 720 }],
    },
    {
      from: 76, h: 'sco', a: 'wal', time: '', hero: { crest: 'irl', glow: 'rgba(22,155,98,0.8)' },
      claim: ['THE HOSTS', 'HAVE A', 'SAFETY NET'], pill: '2 HOST PLACES KEPT', pillWord: 93, row: 'HOSTS: 2 PLACES KEPT',
      devices: [
        { kind: 'chips', word: 79, items: [{ text: 'ENGLAND', crest: 'eng' }, { text: 'IRELAND', crest: 'irl' }, { text: 'SCOTLAND', crest: 'sco' }, { text: 'WALES', crest: 'wal' }], top: 700 },
        { kind: 'big', word: 88, value: '2', label: 'PLACES KEPT FOR HOSTS', color: 'green', top: 900 },
      ],
    },
  ],
  outroWord: 99,
  commentWord: 103,
  tints: ['#0a1a4a', '#3a0a1a', '#4a0a0a', '#0a2a5a', '#0a3a2a', '#0a1a4a'],
  emph: ['EURO', 'FOUR', 'NORWAY', 'TWO', 'BOSNIA,', 'SAFETY', 'DEATH?'],
};
