import { describe, it, expect } from 'vitest';
import {
  BOARD_WIDTH,
  BOARD_HEIGHT,
  createEmptyGrid,
  getShapeCells,
  getDropInterval,
  calculateScore,
  TETROMINO_SHAPES,
} from './domain';

describe('domain', () => {
  describe('createEmptyGrid', () => {
    it('creates a grid of the correct size', () => {
      const grid = createEmptyGrid(10, 20);
      expect(grid.length).toBe(20);
      expect(grid[0].length).toBe(10);
    });

    it('fills grid with nulls', () => {
      const grid = createEmptyGrid(5, 5);
      expect(grid.every((row) => row.every((cell) => cell === null))).toBe(true);
    });
  });

  describe('getShapeCells', () => {
    it('returns correct cells for O piece', () => {
      const cells = getShapeCells('O', 0);
      expect(cells).toEqual([
        [0, 1],
        [0, 2],
        [1, 1],
        [1, 2],
      ]);
    });

    it('returns correct cells for I piece rotation 0', () => {
      const cells = getShapeCells('I', 0);
      expect(cells).toEqual([
        [1, 0],
        [1, 1],
        [1, 2],
        [1, 3],
      ]);
    });

    it('returns correct cells for I piece rotation 1', () => {
      const cells = getShapeCells('I', 1);
      expect(cells).toEqual([
        [0, 2],
        [1, 2],
        [2, 2],
        [3, 2],
      ]);
    });
  });

  describe('getDropInterval', () => {
    it('returns 1000ms for level 1', () => {
      expect(getDropInterval(1)).toBe(1000);
    });

    it('decreases with level', () => {
      expect(getDropInterval(2)).toBe(920);
      expect(getDropInterval(5)).toBe(680);
    });

    it('has a minimum of 50ms', () => {
      expect(getDropInterval(100)).toBe(50);
    });
  });

  describe('calculateScore', () => {
    it('returns 0 for 0 lines', () => {
      expect(calculateScore(0, 1)).toBe(0);
    });

    it('returns 100 for 1 line at level 1', () => {
      expect(calculateScore(1, 1)).toBe(100);
    });

    it('returns 800 for 4 lines at level 1', () => {
      expect(calculateScore(4, 1)).toBe(800);
    });

    it('multiplies by level', () => {
      expect(calculateScore(4, 2)).toBe(1600);
    });
  });

  describe('TETROMINO_SHAPES', () => {
    it('has 4 rotations for each piece', () => {
      for (const type of ['I', 'O', 'T', 'S', 'Z', 'J', 'L'] as const) {
        expect(TETROMINO_SHAPES[type]).toHaveLength(4);
      }
    });

    it('each rotation is 4x4', () => {
      for (const type of ['I', 'O', 'T', 'S', 'Z', 'J', 'L'] as const) {
        for (let r = 0; r < 4; r++) {
          expect(TETROMINO_SHAPES[type][r]).toHaveLength(4);
          expect(TETROMINO_SHAPES[type][r].every((row) => row.length === 4)).toBe(true);
        }
      }
    });
  });
});
