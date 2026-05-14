// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Board
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowDown, Circle, CircleUserRound, Gamepad2, Menu, Pause, RotateCw, Settings, User } from "lucide-react";


export type GameBoardActionId = "button-1-1" | "button-2-2" | "button-3-3" | "upgrade-pro-4" | "button-5-5" | "button-6-6" | "button-7-7" | "button-8-8" | "pause-9" | "button-10-10";

export interface GameBoardProps {
  actions?: Partial<Record<GameBoardActionId, () => void>>;
}

export function GameBoard({ actions }: GameBoardProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-touch-target md:h-[60px] bg-surface border-b border-outline-variant">
      <div className="flex items-center gap-4">
      <button className="md:hidden text-primary p-2" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Menu  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
      </button>
      <span className="font-headline-md text-headline-md font-bold tracking-tighter text-primary">TETRA PRECISION</span>
      </div>
      <div className="flex items-center gap-2 text-primary">
      <button className="p-2 hover:bg-surface-variant transition-colors rounded" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Settings  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
      </button>
      <button className="p-2 hover:bg-surface-variant transition-colors rounded hidden md:block" type="button" data-action-id="button-3-3" onClick={actions?.["button-3-3"]}>
      <CircleUserRound  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* SideNavBar (Desktop) */}
      <nav className="hidden md:flex flex-col fixed left-0 top-[60px] h-[calc(100vh-60px)] w-64 py-gutter bg-surface-container-low border-r border-outline-variant z-40">
      <div className="px-6 pb-6 border-b border-outline-variant mb-4">
      <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded bg-surface-variant flex items-center justify-center border border-outline">
      <User className="text-on-surface-variant" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <div className="font-label-caps text-label-caps text-on-surface">OPERATOR_01</div>
      <div className="text-xs text-on-surface-variant">Level 42 Elite</div>
      </div>
      </div>
      </div>
      <ul className="flex flex-col gap-1 w-full flex-grow">
      <li>
      <a className="flex items-center gap-3 py-3 text-primary border-l-2 border-primary bg-surface-bright pl-4 transition-transform translate-x-1" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Game</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 py-3 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Statistics</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 py-3 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">History</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 py-3 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Leaderboards</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 py-3 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Settings aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Settings</span>
      </a>
      </li>
      </ul>
      <div className="px-4 mt-auto">
      <button className="w-full py-2 border border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors font-label-caps text-label-caps" type="button" data-action-id="upgrade-pro-4" onClick={actions?.["upgrade-pro-4"]}>
                      UPGRADE PRO
                  </button>
      </div>
      </nav>
      {/* Main Content Canvas */}
      <main className="flex flex-col md:flex-row items-center justify-center p-4 md:p-margin-desktop min-h-[calc(100vh-44px)] md:min-h-[calc(100vh-60px)] gap-6 md:gap-gutter max-w-7xl mx-auto">
      {/* Left Panel: Stats (Desktop) / Top Panel (Mobile) */}
      <div className="flex flex-row md:flex-col gap-4 w-full md:w-48 order-2 md:order-1 justify-between md:justify-start">
      <div className="bg-surface p-4 border-t-2 border-primary w-full shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border-l border-r border-b border-outline-variant">
      <h2 className="font-label-caps text-label-caps text-on-surface-variant mb-1">SCORE</h2>
      <div className="font-display-score text-display-score text-on-surface">14,200</div>
      </div>
      <div className="flex flex-row md:flex-col gap-4 w-full">
      <div className="bg-surface p-4 w-full border border-outline-variant">
      <h2 className="font-label-caps text-label-caps text-on-surface-variant mb-1">LEVEL</h2>
      <div className="text-2xl font-bold text-on-surface">8</div>
      </div>
      <div className="bg-surface p-4 w-full border border-outline-variant">
      <h2 className="font-label-caps text-label-caps text-on-surface-variant mb-1">LINES</h2>
      <div className="text-2xl font-bold text-on-surface">42</div>
      </div>
      </div>
      </div>
      {/* Center: Game Board */}
      <div className="order-1 md:order-2 flex flex-col items-center">
      <div className="relative bg-surface border border-outline-variant w-full max-w-[300px] md:max-w-none md:w-board-width-desktop aspect-[1/2] p-1 flex justify-center items-center shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
      {/* The Grid (10x20) */}
      <div className="grid grid-cols-10 grid-rows-20 w-full h-full gap-px bg-surface-variant/30">
      {/* Row 19 (settled blocks example) */}
      <div className="col-start-1 row-start-[20] bg-tetris-j tetromino-block w-full h-full"></div>
      <div className="col-start-2 row-start-[20] bg-tetris-j tetromino-block w-full h-full"></div>
      <div className="col-start-3 row-start-[20] bg-tetris-j tetromino-block w-full h-full"></div>
      <div className="col-start-4 row-start-[20] bg-tetris-z tetromino-block w-full h-full"></div>
      <div className="col-start-5 row-start-[20] bg-tetris-z tetromino-block w-full h-full"></div>
      <div className="col-start-8 row-start-[20] bg-tetris-s tetromino-block w-full h-full"></div>
      <div className="col-start-9 row-start-[20] bg-tetris-s tetromino-block w-full h-full"></div>
      <div className="col-start-3 row-start-[19] bg-tetris-j tetromino-block w-full h-full"></div>
      <div className="col-start-5 row-start-[19] bg-tetris-z tetromino-block w-full h-full"></div>
      <div className="col-start-6 row-start-[19] bg-tetris-z tetromino-block w-full h-full"></div>
      <div className="col-start-9 row-start-[19] bg-tetris-s tetromino-block w-full h-full"></div>
      <div className="col-start-10 row-start-[19] bg-tetris-s tetromino-block w-full h-full"></div>
      {/* Ghost Piece (O block at bottom) */}
      <div className="col-start-6 row-start-[20] tetromino-ghost-o w-full h-full"></div>
      <div className="col-start-7 row-start-[20] tetromino-ghost-o w-full h-full"></div>
      <div className="col-start-6 row-start-[19] tetromino-ghost-o w-full h-full"></div>
      <div className="col-start-7 row-start-[19] tetromino-ghost-o w-full h-full"></div>
      {/* Active Falling Piece (O block) */}
      <div className="col-start-6 row-start-[10] bg-tetris-o tetromino-block tetromino-glow-o w-full h-full z-10"></div>
      <div className="col-start-7 row-start-[10] bg-tetris-o tetromino-block tetromino-glow-o w-full h-full z-10"></div>
      <div className="col-start-6 row-start-[9] bg-tetris-o tetromino-block tetromino-glow-o w-full h-full z-10"></div>
      <div className="col-start-7 row-start-[9] bg-tetris-o tetromino-block tetromino-glow-o w-full h-full z-10"></div>
      </div>
      </div>
      {/* Mobile Controls (Visible only on small screens) */}
      <div className="flex md:hidden w-full max-w-[300px] justify-between mt-4 gap-2">
      <button className="flex-1 h-touch-target border border-outline-variant flex items-center justify-center bg-surface-container-low active:bg-surface-variant" type="button" data-action-id="button-5-5" onClick={actions?.["button-5-5"]}>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      <button className="flex-1 h-touch-target border border-outline-variant flex items-center justify-center bg-surface-container-low active:bg-surface-variant" type="button" data-action-id="button-6-6" onClick={actions?.["button-6-6"]}>
      <ArrowDown aria-hidden={true} focusable="false" />
      </button>
      <button className="flex-1 h-touch-target border border-outline-variant flex items-center justify-center bg-surface-container-low active:bg-surface-variant" type="button" data-action-id="button-7-7" onClick={actions?.["button-7-7"]}>
      <RotateCw aria-hidden={true} focusable="false" />
      </button>
      <button className="flex-1 h-touch-target border border-primary text-primary flex items-center justify-center bg-surface-container-low active:bg-primary active:text-on-primary" type="button" data-action-id="button-8-8" onClick={actions?.["button-8-8"]}>
      <Circle  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      {/* Right Panel: Next/Hold & Actions */}
      <div className="flex flex-col gap-6 w-full md:w-48 order-3">
      <div className="bg-surface p-4 border border-outline-variant flex flex-col items-center">
      <h2 className="font-label-caps text-label-caps text-on-surface-variant w-full text-left mb-4 border-b border-outline-variant pb-2">NEXT</h2>
      <div className="w-24 h-24 grid grid-cols-4 grid-rows-4 gap-px">
      {/* T Block Next */}
      <div className="col-start-2 row-start-2 bg-tetris-t tetromino-block w-full h-full"></div>
      <div className="col-start-3 row-start-2 bg-tetris-t tetromino-block w-full h-full"></div>
      <div className="col-start-4 row-start-2 bg-tetris-t tetromino-block w-full h-full"></div>
      <div className="col-start-3 row-start-3 bg-tetris-t tetromino-block w-full h-full"></div>
      </div>
      </div>
      <div className="bg-surface p-4 border border-outline-variant flex flex-col items-center">
      <h2 className="font-label-caps text-label-caps text-on-surface-variant w-full text-left mb-4 border-b border-outline-variant pb-2">HOLD</h2>
      <div className="w-24 h-24 grid grid-cols-4 grid-rows-4 gap-px opacity-75 grayscale">
      {/* L Block Hold (grayed out) */}
      <div className="col-start-2 row-start-2 bg-tetris-l tetromino-block w-full h-full"></div>
      <div className="col-start-2 row-start-3 bg-tetris-l tetromino-block w-full h-full"></div>
      <div className="col-start-2 row-start-4 bg-tetris-l tetromino-block w-full h-full"></div>
      <div className="col-start-3 row-start-4 bg-tetris-l tetromino-block w-full h-full"></div>
      </div>
      </div>
      <div className="flex gap-2 w-full mt-auto">
      <button className="flex-1 h-touch-target border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors flex items-center justify-center font-label-caps text-label-caps" type="button" data-action-id="pause-9" onClick={actions?.["pause-9"]}>
      <Pause className="mr-1" aria-hidden={true} focusable="false" /> PAUSE
                      </button>
      <button className="flex-1 h-touch-target border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors flex items-center justify-center font-label-caps text-label-caps" type="button" data-action-id="button-10-10" onClick={actions?.["button-10-10"]}>
      <Circle className="mr-1" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </main>
      {/* BottomNavBar (Mobile) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 px-4 md:hidden bg-surface-container border-t border-outline-variant">
      <a className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1" href="#">
      <Gamepad2 aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Play</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Leaderboard</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Training</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors" href="#">
      <User aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Profile</span>
      </a>
      </nav>
    </>
  );
}
