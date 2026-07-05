/**
 * LeetCode coding-practice statistics.
 *
 * Source: LeetCode public GraphQL API (https://leetcode.com/graphql) for the
 * user "devnrohit" (https://leetcode.com/u/devnrohit/), retrieved 2026-06-21.
 * Only verified solved counts and the platform's total-available counts are
 * stored here. Ranking, badges, streak and acceptance rate are intentionally
 * NOT included (not independently verified). Update these values by re-querying
 * the profile when refreshing the portfolio.
 */
export interface LeetCodeDifficulty {
  label: 'Easy' | 'Medium' | 'Hard';
  solved: number;
  total: number;
  accent: 'emerald' | 'amber' | 'rose';
}

export const leetcode = {
  username: 'devnrohit',
  profileUrl: 'https://leetcode.com/u/devnrohit/',
  retrieved: '2026-06-21',
  // Displayed as a conservative "316+" (verified solved count was 318 on retrieval).
  totalSolved: '316+',
  difficulties: [
    { label: 'Easy', solved: 66, total: 951, accent: 'emerald' },
    { label: 'Medium', solved: 154, total: 2071, accent: 'amber' },
    { label: 'Hard', solved: 98, total: 945, accent: 'rose' },
  ] as LeetCodeDifficulty[],
  impact: [
    'Consistent Data Structures & Algorithms practice across 316+ solved problems.',
    'Hands-on across arrays, strings, hashing, trees, graphs, dynamic programming and database (SQL) problem categories.',
    'Sharper analytical reasoning and structured decomposition of complex problems.',
    'Stronger emphasis on solution optimization and cleaner implementations.',
    'Deeper awareness of time- and space-complexity trade-offs.',
    'Disciplined, technical-interview-focused problem-solving practice.',
  ],
};
