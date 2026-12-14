import type { ResultsSpec } from '../templates/ResultsTemplate';
import words from '../../video-projects/np-058/vo/words.json';

// NP-058 Weekend Results, 12-13 Dec 2026: legs 6-1, cards 2 of 3 (PL 3/3 landed, Best of the Rest 3/3 landed, POTW #7 lost 3-3).
// Season 64-33 -> 70-34. Pick of the Weekend 5-1 -> 5-2. Sources: ESPN scoreboards + scoring plays (tools/track.py,
// video-projects/wk-1212/results.md). No Champions League / PL midweek 15-17 Dec (ESPN schedule).
export const spec: ResultsSpec = {
  kind: 'results', dir: 'np-058', words,
  topline: 'NINETY PLUS · WEEKEND RESULTS',
  intro: { title: ['EVERY CARD', 'GRADED'], items: ['PREMIER LEAGUE CARD', 'BEST OF THE REST', 'PICK OF THE WEEKEND'] },
  cards: [
    { from: 6, header: 'SUNDAY', title: ['PREMIER', 'LEAGUE'], tag: '3 LEGS',
      rows: [
        { h: 'ars', a: 'bou', t: 'ARSENAL v BOU 3+ GOALS', score: '4-1', word: 10, win: true },
        { h: 'bha', a: 'eve', t: 'BRIGHTON WIN OR DRAW', score: '2-1', word: 15, win: true },
        { h: 'cry', a: 'mun', t: 'PALACE v UNITED 3+ GOALS', score: '2-1', word: 20, win: true },
      ],
      note: { word: 22, text: "MATETA 35' + 59'" },
      stamp: { word: 33, win: true } },
    { from: 37, header: 'MLS · ITA · ESP', title: ['BEST OF THE', 'REST'], titleColor: 'green', tag: '3 LEGS',
      rows: [
        { h: 'van', a: 'stl', t: 'WHITECAPS TO WIN', score: '2-0', word: 41, win: true },
        { h: 'laz', a: 'rom', t: 'LAZIO v ROMA 3+ GOALS', score: '2-1', word: 47, win: true },
        { h: 'rso', a: 'get', t: 'REAL SOCIEDAD TO WIN', score: '2-0', word: 55, win: true },
      ],
      note: { word: 42, text: "BRIAN WHITE 7' + 62'" },
      stamp: { word: 65, win: true } },
    { from: 70, header: 'PICK OF THE WEEKEND #7', title: ['PICK OF THE', 'WEEKEND'], titleColor: 'gold', tag: 'SERIE A', gold: true,
      rows: [{ h: 'int', a: 'tor', t: 'INTER TO WIN', score: '3-3', word: 74, win: false }],
      note: { word: 79, text: 'TORINO LED 2-1 AND 3-2' },
      goals: { word: 85, crest: 'int', times: ["14'", "50'", "89'"] },
      stamp: { word: 92, win: false } },
  ],
  outro: { from: 97, line: '6 OF 7 LEGS · 2 OF 3 CARDS', record: { word: 103, label: 'SEASON', value: '70-34' },
    banner: { word: 128, text: "FOLLOW SO YOU DON'T MISS THEM" },
    next: [{ word: 110, day: 'SERIES', text: 'PICK OF THE WEEKEND 5-2' }, { word: 117, day: 'THU', text: 'DATA STORY' }, { word: 123, day: 'FRI', text: 'PREMIER LEAGUE PICKS' }] },
  emph: ['LANDED.', 'TWICE', 'PERFECT', 'NEVER', 'SEVENTY', 'FOLLOW'],
};
