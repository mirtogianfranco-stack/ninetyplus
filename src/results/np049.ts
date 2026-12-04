import type { ResultsSpec } from '../templates/ResultsTemplate';
import words from '../../video-projects/np-049/vo/words.json';

// NP-049 Midweek Premier League results (np-048 card), 2-3 Dec 2026: legs 3-1, card BUST (Bournemouth 0-0 Brighton).
// Season 58-25 -> 61-26. Sources: ESPN eng.1 scoreboards + scoring plays (tools/track.py, video-projects/wk-1201/results.md):
// Liverpool 2-1 Sunderland (Barcola 90+5'); Chelsea 2-1 Palace (Colwill 90+4', Estevao 90+6' = 3rd goal); Bournemouth 0-0 Brighton;
// Spurs 1-1 Fulham.
export const spec: ResultsSpec = {
  kind: 'results', dir: 'np-049', words,
  topline: 'NINETY PLUS · MIDWEEK RESULTS',
  intro: { title: ['EVERY PICK', 'GRADED'], items: ['MIDWEEK PREMIER LEAGUE CARD'] },
  cards: [
    { from: 8, header: 'WED + THU', title: ['MIDWEEK', 'CARD'], tag: '4 LEGS',
      rows: [
        { h: 'liv', a: 'sun', t: 'LIVERPOOL TO WIN', score: '2-1', word: 24, win: true },
        { h: 'che', a: 'cry', t: 'CHELSEA v PALACE 3+ GOALS', score: '2-1', word: 35, win: true },
        { h: 'bou', a: 'bha', t: 'BOU v BRIGHTON BOTH SCORE', score: '0-0', word: 45, win: false },
        { h: 'tot', a: 'ful', t: 'SPURS WIN OR DRAW', score: '1-1', word: 50, win: true },
      ],
      note: { word: 18, text: "LIVERPOOL WINNER · 90+5'" },
      goals: { word: 39, crest: 'che', times: ["90+4'", "90+6'"] },
      stamp: { word: 56, win: false } },
  ],
  outro: { from: 65, line: '3 OF 4 LEGS', record: { word: 68, label: 'SEASON', value: '61-26' },
    banner: { word: 84, text: "FOLLOW SO YOU DON'T MISS THEM" },
    next: [{ word: 73, day: 'FRI', text: 'PREMIER LEAGUE PICKS' }, { word: 78, day: 'SAT', text: 'PICK OF THE WEEKEND #7' }] },
  emph: ['TWICE.', 'BARCOLA', 'SIXTH', 'BUST.', 'SIXTY', 'FOLLOW'],
};
