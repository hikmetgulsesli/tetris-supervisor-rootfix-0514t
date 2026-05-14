import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useAppState } from './useAppState';

describe('useAppState', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts in menu screen', () => {
    const { result } = renderHook(() => useAppState());
    expect(result.current.screen).toBe('menu');
  });

  it('can start a new game', () => {
    const { result } = renderHook(() => useAppState());
    act(() => {
      result.current.startNewGame();
    });
    expect(result.current.screen).toBe('playing');
    expect(result.current.activePiece).not.toBeNull();
    expect(result.current.nextPiece).not.toBeNull();
    expect(result.current.score.score).toBe(0);
    expect(result.current.score.level).toBe(1);
  });

  it('can pause and resume game', () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.startNewGame());
    expect(result.current.screen).toBe('playing');

    act(() => result.current.pauseGame());
    expect(result.current.screen).toBe('paused');

    act(() => result.current.resumeGame());
    expect(result.current.screen).toBe('playing');
  });

  it('can restart game', () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.startNewGame());
    act(() => result.current.moveDown());
    act(() => result.current.restartGame());
    expect(result.current.screen).toBe('playing');
    expect(result.current.score.score).toBe(0);
  });

  it('can go to menu', () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.startNewGame());
    act(() => result.current.goToMenu());
    expect(result.current.screen).toBe('menu');
  });

  it('can show and close controls', () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.showControls());
    expect(result.current.screen).toBe('controls');

    act(() => result.current.closeOverlay());
    expect(result.current.screen).toBe('menu');
  });

  it('can show high scores', () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.showHighScores());
    expect(result.current.screen).toBe('highScores');
  });

  it('can move piece left and right', () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.startNewGame());
    const startX = result.current.activePiece!.position.x;

    act(() => result.current.moveLeft());
    expect(result.current.activePiece!.position.x).toBe(startX - 1);

    act(() => result.current.moveRight());
    expect(result.current.activePiece!.position.x).toBe(startX);
  });

  it('can move piece down', () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.startNewGame());
    const startY = result.current.activePiece!.position.y;

    act(() => result.current.moveDown());
    expect(result.current.activePiece!.position.y).toBe(startY + 1);
  });

  it('can rotate piece right', () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.startNewGame());
    const startRotation = result.current.activePiece!.rotation;

    act(() => result.current.rotateRight());
    expect(result.current.activePiece!.rotation).toBe((startRotation + 1) % 4);
  });

  it('can rotate piece left', () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.startNewGame());
    const startRotation = result.current.activePiece!.rotation;

    act(() => result.current.rotateLeft());
    expect(result.current.activePiece!.rotation).toBe((startRotation + 3) % 4);
  });

  it('hard drop locks piece and spawns new one', () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.startNewGame());
    const originalType = result.current.activePiece!.type;

    act(() => result.current.hardDrop());
    // After hard drop, either a new piece is spawned or game over
    expect(result.current.screen).toBe('playing');
    // The board should have locked cells
    const hasLockedCells = result.current.board.grid.some((row) =>
      row.some((cell) => cell !== null)
    );
    expect(hasLockedCells).toBe(true);
  });

  it('exposes state on window.app', () => {
    const { result } = renderHook(() => useAppState());
    expect(window.app).toBeDefined();
    expect(window.app!.state.screen).toBe('menu');
    expect(window.app!.actions.startNewGame).toBeDefined();
  });

  it('piece auto-drops on interval', async () => {
    const { result } = renderHook(() => useAppState());
    act(() => result.current.startNewGame());
    const startY = result.current.activePiece!.position.y;

    // Advance timers by more than the drop interval for level 1 (1000ms)
    act(() => {
      vi.advanceTimersByTime(1100);
    });

    await waitFor(() => {
      expect(result.current.activePiece!.position.y).toBeGreaterThan(startY);
    });
  });
});
