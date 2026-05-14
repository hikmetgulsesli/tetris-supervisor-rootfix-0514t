const HIGH_SCORES_KEY = 'tetris_high_scores';
const MAX_HIGH_SCORES = 10;

export function loadHighScores(): number[] {
  try {
    const raw = localStorage.getItem(HIGH_SCORES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((n) => typeof n === 'number')) {
      return parsed;
    }
  } catch {
    // ignore parse errors
  }
  return [];
}

export function saveHighScore(score: number): number[] {
  const scores = loadHighScores();
  scores.push(score);
  scores.sort((a, b) => b - a);
  const trimmed = scores.slice(0, MAX_HIGH_SCORES);
  try {
    localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore storage errors (e.g. quota exceeded)
  }
  return trimmed;
}

export function clearHighScores(): void {
  try {
    localStorage.removeItem(HIGH_SCORES_KEY);
  } catch {
    // ignore
  }
}
