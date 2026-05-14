import { describe, it, expect, beforeEach } from 'vitest';
import { loadHighScores, saveHighScore, clearHighScores } from './storage';

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('loadHighScores', () => {
    it('returns empty array when no scores stored', () => {
      expect(loadHighScores()).toEqual([]);
    });

    it('returns parsed scores from localStorage', () => {
      localStorage.setItem('tetris_high_scores', JSON.stringify([5000, 3000, 1000]));
      expect(loadHighScores()).toEqual([5000, 3000, 1000]);
    });

    it('returns empty array for invalid json', () => {
      localStorage.setItem('tetris_high_scores', 'not-json');
      expect(loadHighScores()).toEqual([]);
    });

    it('returns empty array for non-array data', () => {
      localStorage.setItem('tetris_high_scores', JSON.stringify({ score: 100 }));
      expect(loadHighScores()).toEqual([]);
    });
  });

  describe('saveHighScore', () => {
    it('saves a new score', () => {
      const scores = saveHighScore(1000);
      expect(scores).toEqual([1000]);
      expect(loadHighScores()).toEqual([1000]);
    });

    it('sorts scores descending', () => {
      saveHighScore(1000);
      saveHighScore(5000);
      saveHighScore(3000);
      expect(loadHighScores()).toEqual([5000, 3000, 1000]);
    });

    it('keeps only top 10 scores', () => {
      for (let i = 1; i <= 12; i++) {
        saveHighScore(i * 100);
      }
      const scores = loadHighScores();
      expect(scores).toHaveLength(10);
      expect(scores[0]).toBe(1200);
    });
  });

  describe('clearHighScores', () => {
    it('removes all scores', () => {
      saveHighScore(1000);
      clearHighScores();
      expect(loadHighScores()).toEqual([]);
    });
  });
});
