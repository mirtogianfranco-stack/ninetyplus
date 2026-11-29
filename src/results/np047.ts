import type { ResultsSpec } from '../templates/ResultsTemplate';
import words from '../../video-projects/np-047/vo/words.json';

// NP-047 Weekend Results, 27-29 Nov 2026: legs 3-5, cards 0 of 3 (POTW #6 lost, PL 2/4 bust, BotR 1/3 bust).
// Season 55-20 -> 58-25. Pick of the Weekend 5-0 -> 5-1. Sources: ESPN scoreboards + scoring plays + Columbus v Miami summary
// (Messi 2 shots, 0 on target) (tools/track.py, video-projects/wk-1128/results.md). Midweek PL fixtures: ESPN eng.1 1-3 Dec
// (wk-1128/midweek_fixtures.txt); no Champions League this week (owner).
export const spec: ResultsSpec = {
  kind: 'results', dir: 'np-047', words,
  topline: 'NINETY PLUS · WEEKEND RESULTS',
  intro: { title: ['EVERY CARD', 'GRADED'], items: ['PICK OF THE WEEKEND', 'PREMIER LEAGUE CARD', 'BEST OF THE REST'] },
  cards: [
    { from: 8, header: 'PICK OF THE WEEKEND #6', title: ['PICK OF THE', 'WEEKEND'], titleColor: 'gold', tag: 'MLS PLAYOFFS', gold: true,
      rows: [{ h: 'clb', a: 'mia', t: 'MESSI TO SCORE', score: '1-0', word: 20, win: false }],
      note: { word: 29, text: 'MESSI · 0 SHOTS ON TARGET' },
      goals: { word: 38, crest: 'clb', times: ["90+2'"] },
      stamp: { word: 43, win: false } },
    { from: 47, header: 'SAT + SUN', title: ['PREMIER', 'LEAGUE'], tag: '4 LEGS',
      rows: [
        { h: 'mun', a: 'bre', t: 'UTD v BRENTFORD BOTH SCORE', score: '0-4', word: 51, win: false },
        { h: 'lee', a: 'cov', t: 'LEEDS TO WIN', score: '3-0', word: 62, win: true },
        { h: 'eve', a: 'liv', t: 'LIVERPOOL WIN OR DRAW', score: '1-1', word: 67, win: true },
        { h: 'ful', a: 'bou', t: 'EVANILSON TO SCORE', score: '1-2', word: 72, win: false },
      ],
      note: { word: 74, text: 'EVANILSON RUN ENDS AT 6' },
      stamp: { word: 80, win: false } },
    { from: 81, header: 'ITA · MLS', title: ['BEST OF THE', 'REST'], titleColor: 'green', tag: '3 LEGS',
      rows: [
        { h: 'int', a: 'gen', t: 'INTER TO WIN', score: '4-0', word: 85, win: true },
        { h: 'udi', a: 'fio', t: 'UDI v FIORENTINA 3+ GOALS', score: '1-0', word: 91, win: false },
        { h: 'cin', a: 'nsh', t: 'NASHVILLE TO WIN', score: '1-0', word: 98, win: false },
      ],
      goals: { word: 103, crest: 'cin', times: ["88'"] },
      stamp: { word: 110, win: false } },
  ],
  outro: { from: 111, line: '3 OF 8 LEGS · 0 OF 3 CARDS', record: { word: 117, label: 'SEASON', value: '58-25' },
    banner: { word: 147, text: "FOLLOW SO YOU DON'T MISS THEM" },
    next: [{ word: 125, day: 'SERIES', text: 'PICK OF THE WEEKEND 5-1' }, { word: 135, day: 'TUE', text: 'MIDWEEK PREMIER LEAGUE PICKS' }, { word: 143, day: 'THU', text: 'DATA STORY' }] },
  emph: ['WORST', 'TARGET,', 'BUST.', 'FIFTY', 'AGAIN.', 'FOLLOW'],
};
