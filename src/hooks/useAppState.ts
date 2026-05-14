import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivePiece,
  BoardState,
  BOARD_HEIGHT,
  BOARD_WIDTH,
  calculateScore,
  CellValue,
  createEmptyGrid,
  GameScreen,
  GameState,
  getDropInterval,
  getShapeCells,
  Position,
  ScoreState,
  TetrominoType,
  TETROMINO_SPAWN_X,
  TETROMINO_SPAWN_Y,
} from '../types/domain';
import { loadHighScores, saveHighScore } from '../utils/storage';

const TETROMINO_TYPES: TetrominoType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

function randomTetromino(): TetrominoType {
  return TETROMINO_TYPES[Math.floor(Math.random() * TETROMINO_TYPES.length)];
}

function createInitialScoreState(): ScoreState {
  return {
    score: 0,
    level: 1,
    lines: 0,
    highScores: loadHighScores(),
  };
}

function createInitialGameState(): GameState {
  return {
    screen: 'menu',
    board: {
      grid: createEmptyGrid(BOARD_WIDTH, BOARD_HEIGHT),
      width: BOARD_WIDTH,
      height: BOARD_HEIGHT,
    },
    activePiece: null,
    nextPiece: randomTetromino(),
    score: createInitialScoreState(),
    isRunning: false,
  };
}

function getPieceCells(piece: ActivePiece): [number, number][] {
  const shapeCells = getShapeCells(piece.type, piece.rotation);
  return shapeCells.map(([r, c]) => [piece.position.y + r, piece.position.x + c]);
}

function isValidPosition(
  board: BoardState,
  type: TetrominoType,
  position: Position,
  rotation: number
): boolean {
  const shapeCells = getShapeCells(type, rotation);
  for (const [r, c] of shapeCells) {
    const boardRow = position.y + r;
    const boardCol = position.x + c;
    if (boardCol < 0 || boardCol >= board.width || boardRow >= board.height) {
      return false;
    }
    if (boardRow >= 0 && board.grid[boardRow][boardCol] !== null) {
      return false;
    }
  }
  return true;
}

function lockPiece(board: BoardState, piece: ActivePiece): BoardState {
  const newGrid = board.grid.map((row) => [...row]);
  const cells = getPieceCells(piece);
  for (const [r, c] of cells) {
    if (r >= 0 && r < board.height && c >= 0 && c < board.width) {
      newGrid[r][c] = piece.type;
    }
  }
  return { ...board, grid: newGrid };
}

function clearLines(board: BoardState): { board: BoardState; linesCleared: number } {
  const newGrid: CellValue[][] = [];
  let linesCleared = 0;
  for (let r = 0; r < board.height; r++) {
    if (board.grid[r].every((cell) => cell !== null)) {
      linesCleared++;
    } else {
      newGrid.push(board.grid[r]);
    }
  }
  while (newGrid.length < board.height) {
    newGrid.unshift(Array.from({ length: board.width }, () => null));
  }
  return { board: { ...board, grid: newGrid }, linesCleared };
}

function spawnPiece(nextPiece: TetrominoType): { piece: ActivePiece; next: TetrominoType } {
  const piece: ActivePiece = {
    type: nextPiece,
    position: { x: TETROMINO_SPAWN_X, y: TETROMINO_SPAWN_Y },
    rotation: 0,
  };
  return { piece, next: randomTetromino() };
}

const WALL_KICKS: [number, number][] = [
  [0, 0],
  [-1, 0],
  [1, 0],
  [0, -1],
  [-1, -1],
  [1, -1],
  [-2, 0],
  [2, 0],
];

export interface AppActions {
  startNewGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  restartGame: () => void;
  goToMenu: () => void;
  showControls: () => void;
  showHighScores: () => void;
  closeOverlay: () => void;
  moveLeft: () => void;
  moveRight: () => void;
  moveDown: () => void;
  hardDrop: () => void;
  rotateLeft: () => void;
  rotateRight: () => void;
}

export interface AppState extends GameState, AppActions {}

declare global {
  interface Window {
    app?: {
      state: GameState;
      actions: AppActions;
    };
  }
}

export function useAppState(): AppState {
  const [state, setState] = useState<GameState>(createInitialGameState);
  const stateRef = useRef(state);
  stateRef.current = state;

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearGameInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startGameLoop = useCallback(
    (currentState: GameState) => {
      clearGameInterval();
      const interval = getDropInterval(currentState.score.level);
      intervalRef.current = setInterval(() => {
        const s = stateRef.current;
        if (s.screen !== 'playing' || !s.activePiece) return;

        const newPos = { ...s.activePiece.position, y: s.activePiece.position.y + 1 };
        if (isValidPosition(s.board, s.activePiece.type, newPos, s.activePiece.rotation)) {
          setState((prev) => ({
            ...prev,
            activePiece: { ...prev.activePiece!, position: newPos },
          }));
        } else {
          // Lock piece
          let newBoard = lockPiece(s.board, s.activePiece);
          const { board: clearedBoard, linesCleared } = clearLines(newBoard);
          newBoard = clearedBoard;

          const newLines = s.score.lines + linesCleared;
          const newLevel = Math.floor(newLines / 10) + 1;
          const points = calculateScore(linesCleared, s.score.level);
          const newScore: ScoreState = {
            score: s.score.score + points,
            level: newLevel,
            lines: newLines,
            highScores: s.score.highScores,
          };

          const { piece, next } = spawnPiece(s.nextPiece!);

          if (!isValidPosition(newBoard, piece.type, piece.position, piece.rotation)) {
            // Game over
            const highScores = saveHighScore(newScore.score);
            setState({
              ...s,
              screen: 'gameOver',
              board: newBoard,
              activePiece: null,
              nextPiece: next,
              score: { ...newScore, highScores },
              isRunning: false,
            });
            clearGameInterval();
            return;
          }

          setState({
            ...s,
            board: newBoard,
            activePiece: piece,
            nextPiece: next,
            score: newScore,
          });
        }
      }, interval);
    },
    [clearGameInterval]
  );

  const startNewGame = useCallback(() => {
    const next = randomTetromino();
    const { piece, next: newNext } = spawnPiece(next);
    const board = {
      grid: createEmptyGrid(BOARD_WIDTH, BOARD_HEIGHT),
      width: BOARD_WIDTH,
      height: BOARD_HEIGHT,
    };
    const score = createInitialScoreState();
    const newState: GameState = {
      screen: 'playing',
      board,
      activePiece: piece,
      nextPiece: newNext,
      score,
      isRunning: true,
    };
    setState(newState);
    startGameLoop(newState);
  }, [startGameLoop]);

  const pauseGame = useCallback(() => {
    setState((prev) => {
      if (prev.screen !== 'playing') return prev;
      return { ...prev, screen: 'paused' as const, isRunning: false };
    });
    clearGameInterval();
  }, [clearGameInterval]);

  const resumeGame = useCallback(() => {
    setState((prev) => {
      if (prev.screen !== 'paused') return prev;
      const resumed: GameState = { ...prev, screen: 'playing', isRunning: true };
      // startGameLoop will read the latest state via ref
      return resumed;
    });
    // Delay slightly so setState completes before loop reads ref
    setTimeout(() => {
      startGameLoop(stateRef.current);
    }, 0);
  }, [startGameLoop]);

  const restartGame = useCallback(() => {
    clearGameInterval();
    startNewGame();
  }, [clearGameInterval, startNewGame]);

  const goToMenu = useCallback(() => {
    clearGameInterval();
    setState((prev) => ({
      ...createInitialGameState(),
      score: { ...createInitialScoreState(), highScores: prev.score.highScores },
    }));
  }, [clearGameInterval]);

  const showControls = useCallback(() => {
    setState((prev) => ({ ...prev, screen: 'controls' }));
  }, []);

  const showHighScores = useCallback(() => {
    setState((prev) => ({
      ...prev,
      screen: 'highScores',
      score: { ...prev.score, highScores: loadHighScores() },
    }));
  }, []);

  const closeOverlay = useCallback(() => {
    setState((prev) => {
      if (prev.screen === 'controls' || prev.screen === 'highScores') {
        return { ...prev, screen: 'menu' };
      }
      return prev;
    });
  }, []);

  const moveLeft = useCallback(() => {
    setState((prev) => {
      if (prev.screen !== 'playing' || !prev.activePiece) return prev;
      const newPos = { ...prev.activePiece.position, x: prev.activePiece.position.x - 1 };
      if (isValidPosition(prev.board, prev.activePiece.type, newPos, prev.activePiece.rotation)) {
        return { ...prev, activePiece: { ...prev.activePiece, position: newPos } };
      }
      return prev;
    });
  }, []);

  const moveRight = useCallback(() => {
    setState((prev) => {
      if (prev.screen !== 'playing' || !prev.activePiece) return prev;
      const newPos = { ...prev.activePiece.position, x: prev.activePiece.position.x + 1 };
      if (isValidPosition(prev.board, prev.activePiece.type, newPos, prev.activePiece.rotation)) {
        return { ...prev, activePiece: { ...prev.activePiece, position: newPos } };
      }
      return prev;
    });
  }, []);

  const moveDown = useCallback(() => {
    setState((prev) => {
      if (prev.screen !== 'playing' || !prev.activePiece) return prev;
      const newPos = { ...prev.activePiece.position, y: prev.activePiece.position.y + 1 };
      if (isValidPosition(prev.board, prev.activePiece.type, newPos, prev.activePiece.rotation)) {
        return { ...prev, activePiece: { ...prev.activePiece, position: newPos } };
      }
      return prev;
    });
  }, []);

  const hardDrop = useCallback(() => {
    setState((prev) => {
      if (prev.screen !== 'playing' || !prev.activePiece) return prev;
      let dropY = prev.activePiece.position.y;
      while (
        isValidPosition(
          prev.board,
          prev.activePiece.type,
          { ...prev.activePiece.position, y: dropY + 1 },
          prev.activePiece.rotation
        )
      ) {
        dropY++;
      }
      const droppedPiece = { ...prev.activePiece, position: { ...prev.activePiece.position, y: dropY } };
      let newBoard = lockPiece(prev.board, droppedPiece);
      const { board: clearedBoard, linesCleared } = clearLines(newBoard);
      newBoard = clearedBoard;

      const newLines = prev.score.lines + linesCleared;
      const newLevel = Math.floor(newLines / 10) + 1;
      const points = calculateScore(linesCleared, prev.score.level);
      const newScore: ScoreState = {
        score: prev.score.score + points,
        level: newLevel,
        lines: newLines,
        highScores: prev.score.highScores,
      };

      const { piece, next } = spawnPiece(prev.nextPiece!);

      if (!isValidPosition(newBoard, piece.type, piece.position, piece.rotation)) {
        const highScores = saveHighScore(newScore.score);
        clearGameInterval();
        return {
          ...prev,
          screen: 'gameOver',
          board: newBoard,
          activePiece: null,
          nextPiece: next,
          score: { ...newScore, highScores },
          isRunning: false,
        };
      }

      return {
        ...prev,
        board: newBoard,
        activePiece: piece,
        nextPiece: next,
        score: newScore,
      };
    });
  }, []);

  const rotateLeft = useCallback(() => {
    setState((prev) => {
      if (prev.screen !== 'playing' || !prev.activePiece) return prev;
      const newRotation = (prev.activePiece.rotation + 3) % 4;
      for (const [dx, dy] of WALL_KICKS) {
        const newPos = {
          x: prev.activePiece.position.x + dx,
          y: prev.activePiece.position.y + dy,
        };
        if (isValidPosition(prev.board, prev.activePiece.type, newPos, newRotation)) {
          return { ...prev, activePiece: { ...prev.activePiece, position: newPos, rotation: newRotation } };
        }
      }
      return prev;
    });
  }, []);

  const rotateRight = useCallback(() => {
    setState((prev) => {
      if (prev.screen !== 'playing' || !prev.activePiece) return prev;
      const newRotation = (prev.activePiece.rotation + 1) % 4;
      for (const [dx, dy] of WALL_KICKS) {
        const newPos = {
          x: prev.activePiece.position.x + dx,
          y: prev.activePiece.position.y + dy,
        };
        if (isValidPosition(prev.board, prev.activePiece.type, newPos, newRotation)) {
          return { ...prev, activePiece: { ...prev.activePiece, position: newPos, rotation: newRotation } };
        }
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    return () => {
      clearGameInterval();
    };
  }, [clearGameInterval]);

  // Keyboard controls
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.repeat) return;
      const s = stateRef.current;
      switch (e.key) {
        case 'ArrowLeft':
        case 'a':
          e.preventDefault();
          if (s.screen === 'playing') moveLeft();
          break;
        case 'ArrowRight':
        case 'd':
          e.preventDefault();
          if (s.screen === 'playing') moveRight();
          break;
        case 'ArrowDown':
        case 's':
          e.preventDefault();
          if (s.screen === 'playing') moveDown();
          break;
        case 'ArrowUp':
        case 'w':
        case 'x':
          e.preventDefault();
          if (s.screen === 'playing') rotateRight();
          break;
        case 'z':
          e.preventDefault();
          if (s.screen === 'playing') rotateLeft();
          break;
        case ' ':
          e.preventDefault();
          if (s.screen === 'playing') hardDrop();
          break;
        case 'Escape':
        case 'p':
          e.preventDefault();
          if (s.screen === 'playing') pauseGame();
          else if (s.screen === 'paused') resumeGame();
          break;
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveLeft, moveRight, moveDown, hardDrop, rotateLeft, rotateRight, pauseGame, resumeGame]);

  // Expose on window.app for smoke tests
  useEffect(() => {
    const actions: AppActions = {
      startNewGame,
      pauseGame,
      resumeGame,
      restartGame,
      goToMenu,
      showControls,
      showHighScores,
      closeOverlay,
      moveLeft,
      moveRight,
      moveDown,
      hardDrop,
      rotateLeft,
      rotateRight,
    };
    window.app = { state, actions };
  }, [
    state,
    startNewGame,
    pauseGame,
    resumeGame,
    restartGame,
    goToMenu,
    showControls,
    showHighScores,
    closeOverlay,
    moveLeft,
    moveRight,
    moveDown,
    hardDrop,
    rotateLeft,
    rotateRight,
  ]);

  return {
    ...state,
    startNewGame,
    pauseGame,
    resumeGame,
    restartGame,
    goToMenu,
    showControls,
    showHighScores,
    closeOverlay,
    moveLeft,
    moveRight,
    moveDown,
    hardDrop,
    rotateLeft,
    rotateRight,
  };
}
