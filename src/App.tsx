import { AppProvider, useAppContext } from './contexts/AppContext';
import {
  MainMenu,
  GameBoard,
  GameOver,
  PauseOverlay,
  ControlsHelp,
} from './screens';
import './App.css';

function GameRouter() {
  const ctx = useAppContext();

  const mainMenuActions = {
    'new-game-5': ctx.startNewGame,
    'continue-6': ctx.startNewGame,
    'high-scores-7': ctx.showHighScores,
    'controls-8': ctx.showControls,
  };

  const gameBoardActions = {
    'pause-9': ctx.pauseGame,
    'button-5-5': ctx.rotateLeft,
    'button-6-6': ctx.moveDown,
    'button-7-7': ctx.rotateRight,
    'button-8-8': ctx.hardDrop,
    'button-10-10': ctx.restartGame,
  };

  const pauseOverlayActions = {
    'resume-1': ctx.resumeGame,
    'restart-2': ctx.restartGame,
    'exit-to-menu-3': ctx.goToMenu,
  };

  const gameOverActions = {
    'play-again-1': ctx.restartGame,
    'main-menu-2': ctx.goToMenu,
  };

  const controlsHelpActions = {
    'close-5': ctx.closeOverlay,
  };

  switch (ctx.screen) {
    case 'menu':
      return <MainMenu actions={mainMenuActions} />;
    case 'playing':
      return <GameBoard actions={gameBoardActions} />;
    case 'paused':
      return (
        <>
          <GameBoard actions={gameBoardActions} />
          <PauseOverlay actions={pauseOverlayActions} />
        </>
      );
    case 'gameOver':
      return (
        <>
          <GameBoard actions={gameBoardActions} />
          <GameOver actions={gameOverActions} />
        </>
      );
    case 'controls':
      return <ControlsHelp actions={controlsHelpActions} />;
    case 'highScores':
      return (
        <div className="high-scores-screen">
          <div className="high-scores-card">
            <h2 className="high-scores-title">High Scores</h2>
            {ctx.score.highScores.length === 0 ? (
              <p className="high-scores-empty">No high scores yet</p>
            ) : (
              <ol className="high-scores-list">
                {ctx.score.highScores.map((s, i) => (
                  <li key={i} className="high-scores-item">
                    <span>#{i + 1}</span>
                    <span>{s.toLocaleString()}</span>
                  </li>
                ))}
              </ol>
            )}
            <button className="high-scores-back" onClick={ctx.closeOverlay}>
              Back to Menu
            </button>
          </div>
        </div>
      );
    default:
      return <MainMenu actions={mainMenuActions} />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <div data-setfarm-root="tetris" className="app-root">
        <GameRouter />
      </div>
    </AppProvider>
  );
}
