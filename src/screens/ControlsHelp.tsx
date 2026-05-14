// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Controls Help
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, CircleUserRound, Gamepad2, Info, Menu, MousePointerClick, Settings, User, X } from "lucide-react";


export type ControlsHelpActionId = "button-1-1" | "button-2-2" | "button-3-3" | "upgrade-pro-4" | "close-5";

export interface ControlsHelpProps {
  actions?: Partial<Record<ControlsHelpActionId, () => void>>;
}

export function ControlsHelp({ actions }: ControlsHelpProps) {
  return (
    <>
      {/* Header / TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-touch-target bg-surface dark:bg-surface border-b border-outline-variant">
      <div className="flex items-center gap-4">
      <button aria-label="Menu" className="text-primary dark:text-primary hover:bg-surface-variant dark:hover:bg-surface-variant transition-colors p-2 rounded-full h-10 w-10 flex items-center justify-center active:scale-95 duration-100" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <span className="font-headline-md text-headline-md font-bold tracking-tighter text-primary dark:text-primary">TETRA PRECISION</span>
      </div>
      <div className="flex items-center gap-2 hidden md:flex">
      <button aria-label="Settings" className="text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-variant dark:hover:bg-surface-variant transition-colors p-2 rounded-full h-10 w-10 flex items-center justify-center active:scale-95 duration-100" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="Account" className="text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-variant dark:hover:bg-surface-variant transition-colors p-2 rounded-full h-10 w-10 flex items-center justify-center active:scale-95 duration-100" type="button" data-action-id="button-3-3" onClick={actions?.["button-3-3"]}>
      <CircleUserRound aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* SideNavBar (Desktop) */}
      <nav className="hidden md:flex flex-col fixed left-0 top-touch-target h-[calc(100vh-44px)] w-board-width-desktop py-gutter bg-surface-container-low dark:bg-surface-container-low border-r border-outline-variant z-40">
      <div className="px-6 mb-8 flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center border border-outline-variant overflow-hidden">
      <User className="text-on-surface-variant text-2xl" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h2 className="font-headline-md text-headline-md font-bold text-primary">OPERATOR_01</h2>
      <p className="font-label-caps text-label-caps text-on-surface-variant">Level 42 Elite</p>
      </div>
      </div>
      <ul className="flex flex-col gap-2 flex-grow">
      <li>
      <a className="flex items-center gap-4 py-3 px-6 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Game</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-4 py-3 px-6 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Statistics</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-4 py-3 px-6 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">History</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-4 py-3 px-6 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Leaderboards</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-4 py-3 px-6 text-primary border-l-2 border-primary bg-surface-bright pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors active:translate-x-1 transition-transform" href="#">
      <Settings  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Settings</span>
      </a>
      </li>
      </ul>
      <div className="px-6 mt-auto">
      <button className="w-full border border-outline-variant text-primary font-label-caps text-label-caps py-3 rounded hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-2" type="button" data-action-id="upgrade-pro-4" onClick={actions?.["upgrade-pro-4"]}>
      <Circle className="text-sm" aria-hidden={true} focusable="false" />
                      UPGRADE PRO
                  </button>
      </div>
      </nav>
      {/* Main Content Canvas */}
      <main className="flex-grow pt-[calc(44px+20px)] md:pl-[calc(400px+40px)] pb-[calc(64px+20px)] md:pb-margin-desktop px-margin-mobile md:pr-margin-desktop max-w-7xl mx-auto w-full flex flex-col items-center">
      {/* Controls Help Modal/Page Container */}
      <div className="w-full max-w-4xl bg-surface-container rounded-xl border border-outline-variant overflow-hidden flex flex-col md:flex-row shadow-lg">
      {/* Left Column: Controls */}
      <div className="flex-1 p-6 md:p-8 md:border-r border-outline-variant flex flex-col gap-8">
      <div>
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant">
      <Circle className="text-primary text-3xl" aria-hidden={true} focusable="false" />
      <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">Controls</h1>
      </div>
      <div className="space-y-6">
      {/* Desktop Controls */}
      <div>
      <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-4 uppercase tracking-widest">Keyboard (Desktop)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="bg-surface p-4 rounded-lg border border-outline-variant flex items-center justify-between">
      <span className="font-body-md text-body-md text-on-surface">Move Left/Right</span>
      <div className="flex gap-1">
      <kbd className="bg-surface-variant px-2 py-1 rounded border border-outline-variant text-on-surface font-mono text-sm shadow-sm">←</kbd>
      <kbd className="bg-surface-variant px-2 py-1 rounded border border-outline-variant text-on-surface font-mono text-sm shadow-sm">→</kbd>
      </div>
      </div>
      <div className="bg-surface p-4 rounded-lg border border-outline-variant flex items-center justify-between">
      <span className="font-body-md text-body-md text-on-surface">Soft Drop</span>
      <kbd className="bg-surface-variant px-2 py-1 rounded border border-outline-variant text-on-surface font-mono text-sm shadow-sm">↓</kbd>
      </div>
      <div className="bg-surface p-4 rounded-lg border border-outline-variant flex items-center justify-between">
      <span className="font-body-md text-body-md text-on-surface">Rotate Clockwise</span>
      <kbd className="bg-surface-variant px-2 py-1 rounded border border-outline-variant text-on-surface font-mono text-sm shadow-sm">↑</kbd>
      </div>
      <div className="bg-surface p-4 rounded-lg border border-outline-variant flex items-center justify-between">
      <span className="font-body-md text-body-md text-on-surface">Hard Drop</span>
      <kbd className="bg-surface-variant px-4 py-1 rounded border border-primary text-primary font-mono text-sm shadow-sm">Space</kbd>
      </div>
      <div className="bg-surface p-4 rounded-lg border border-outline-variant flex items-center justify-between">
      <span className="font-body-md text-body-md text-on-surface">Hold Piece</span>
      <kbd className="bg-surface-variant px-2 py-1 rounded border border-outline-variant text-on-surface font-mono text-sm shadow-sm">C</kbd>
      </div>
      <div className="bg-surface p-4 rounded-lg border border-outline-variant flex items-center justify-between">
      <span className="font-body-md text-body-md text-on-surface">Pause Game</span>
      <kbd className="bg-surface-variant px-2 py-1 rounded border border-outline-variant text-on-surface font-mono text-sm shadow-sm">P</kbd>
      </div>
      </div>
      <p className="font-label-caps text-label-caps text-on-surface-variant mt-3 text-right">*WASD keys are also supported.</p>
      </div>
      {/* Mobile Controls */}
      <div className="pt-4 border-t border-outline-variant">
      <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-4 uppercase tracking-widest flex items-center gap-2">
      <MousePointerClick className="text-sm" aria-hidden={true} focusable="false" /> Touch (Mobile)
                                  </h3>
      <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4 bg-surface p-3 rounded-lg border border-outline-variant">
      <div className="w-10 h-10 bg-surface-variant rounded-full flex items-center justify-center shrink-0">
      <Circle className="text-on-surface" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h4 className="font-body-md text-body-md font-semibold text-on-surface">Swipe Left / Right</h4>
      <p className="font-body-sm text-on-surface-variant text-sm">Move active piece horizontally.</p>
      </div>
      </div>
      <div className="flex items-center gap-4 bg-surface p-3 rounded-lg border border-outline-variant">
      <div className="w-10 h-10 bg-surface-variant rounded-full flex items-center justify-center shrink-0">
      <Circle className="text-on-surface" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h4 className="font-body-md text-body-md font-semibold text-on-surface">Swipe Down</h4>
      <p className="font-body-sm text-on-surface-variant text-sm">Soft drop. Accelerates descent.</p>
      </div>
      </div>
      <div className="flex items-center gap-4 bg-surface p-3 rounded-lg border border-outline-variant border-l-2 border-l-primary">
      <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0 text-primary">
      <MousePointerClick className="text-primary" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h4 className="font-body-md text-body-md font-semibold text-on-surface">Tap Board</h4>
      <p className="font-body-sm text-on-surface-variant text-sm">Rotate piece clockwise.</p>
      </div>
      </div>
      <div className="flex items-center gap-4 bg-surface p-3 rounded-lg border border-outline-variant">
      <div className="w-10 h-10 bg-surface-variant rounded-full flex items-center justify-center shrink-0">
      <Circle className="text-on-surface" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h4 className="font-body-md text-body-md font-semibold text-on-surface">Swipe Up</h4>
      <p className="font-body-sm text-on-surface-variant text-sm">Hard drop. Instantly places piece.</p>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Right Column: Rules & Scoring */}
      <div className="flex-1 p-6 md:p-8 bg-surface-container-low flex flex-col gap-8">
      <div>
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant">
      <Circle className="text-tertiary text-3xl" aria-hidden={true} focusable="false" />
      <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Rules &amp; Scoring</h2>
      </div>
      <div className="space-y-6">
      {/* Rules */}
      <div>
      <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-3 uppercase tracking-widest">Objective</h3>
      <p className="font-body-md text-body-md text-on-surface mb-4 leading-relaxed">
                                      Maneuver falling Tetrominoes to form complete, gapless horizontal lines across the 10x20 board. Completed lines disappear, granting points. The game ends when un-cleared lines reach the top of the board.
                                  </p>
      <div className="bg-surface p-4 border-l-2 border-tertiary rounded-r flex items-start gap-3">
      <Info className="text-tertiary mt-1" aria-hidden={true} focusable="false" />
      <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                                          The "Ghost Piece" outlines where your current piece will land. Use it to plan your drops precisely.
                                      </p>
      </div>
      </div>
      {/* Scoring */}
      <div>
      <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-4 uppercase tracking-widest">Scoring Values</h3>
      <div className="bg-surface rounded-lg border border-outline-variant overflow-hidden">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-surface-variant border-b border-outline-variant">
      <th className="py-2 px-4 font-label-caps text-label-caps text-on-surface-variant font-semibold">Action</th>
      <th className="py-2 px-4 font-label-caps text-label-caps text-on-surface-variant font-semibold text-right">Points</th>
      </tr>
      </thead>
      <tbody className="font-body-md text-body-md text-on-surface text-sm">
      <tr className="border-b border-outline-variant">
      <td className="py-3 px-4">Single Line</td>
      <td className="py-3 px-4 text-right font-mono">100</td>
      </tr>
      <tr className="border-b border-outline-variant">
      <td className="py-3 px-4">Double Line</td>
      <td className="py-3 px-4 text-right font-mono">300</td>
      </tr>
      <tr className="border-b border-outline-variant">
      <td className="py-3 px-4">Triple Line</td>
      <td className="py-3 px-4 text-right font-mono">500</td>
      </tr>
      <tr className="border-b border-outline-variant bg-primary/5">
      <td className="py-3 px-4 font-semibold text-primary">Tetris (4 Lines)</td>
      <td className="py-3 px-4 text-right font-mono font-bold text-primary">800</td>
      </tr>
      <tr>
      <td className="py-3 px-4 text-on-surface-variant italic">Back-to-Back Tetris</td>
      <td className="py-3 px-4 text-right font-mono text-tertiary">1200</td>
      </tr>
      </tbody>
      </table>
      </div>
      <p className="font-label-caps text-label-caps text-on-surface-variant mt-3 text-right">*Points multiply by your current Level.</p>
      </div>
      </div>
      </div>
      <div className="mt-auto pt-6 flex justify-end">
      <button className="h-touch-target px-8 border border-outline-variant text-on-surface font-label-caps text-label-caps rounded hover:bg-surface-variant transition-colors flex items-center gap-2" type="button" data-action-id="close-5" onClick={actions?.["close-5"]}>
      <X aria-hidden={true} focusable="false" />
                              CLOSE
                          </button>
      </div>
      </div>
      </div>
      </main>
      {/* BottomNavBar (Mobile) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 px-4 md:hidden bg-surface-container dark:bg-surface-container border-t border-outline-variant rounded-t-xl pb-safe">
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors p-2 w-16" href="#">
      <Gamepad2 className="mb-1" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-[10px] uppercase tracking-wider">Play</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors p-2 w-16" href="#">
      <Circle className="mb-1" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-[10px] uppercase tracking-wider">Rank</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors p-2 w-16" href="#">
      <Circle className="mb-1" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-[10px] uppercase tracking-wider">Train</span>
      </a>
      <a className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1 w-20 active:scale-95 transition-transform" href="#">
      <User  style={{fontVariationSettings: "'FILL' 1"}} className="mb-1" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-[10px] uppercase tracking-wider font-bold">Profile</span>
      </a>
      </nav>
    </>
  );
}
