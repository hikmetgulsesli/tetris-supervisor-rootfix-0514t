// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Main Menu
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, CircleUserRound, Gamepad2, Menu, Settings, User } from "lucide-react";


export type MainMenuActionId = "button-1-1" | "button-2-2" | "button-3-3" | "upgrade-pro-4" | "new-game-5" | "continue-6" | "high-scores-7" | "controls-8";

export interface MainMenuProps {
  actions?: Partial<Record<MainMenuActionId, () => void>>;
}

export function MainMenu({ actions }: MainMenuProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="bg-surface dark:bg-surface border-b border-outline-variant fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-touch-target">
      <div className="flex items-center gap-gutter">
      <button className="md:hidden text-on-surface-variant hover:bg-surface-variant transition-colors p-2 rounded-full flex items-center justify-center" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <span className="font-headline-md text-headline-md font-bold tracking-tighter text-primary dark:text-primary">TETRA PRECISION</span>
      </div>
      <div className="flex items-center gap-2">
      <button className="text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-variant dark:hover:bg-surface-variant transition-colors p-2 rounded-full flex items-center justify-center" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-variant dark:hover:bg-surface-variant transition-colors p-2 rounded-full flex items-center justify-center" type="button" data-action-id="button-3-3" onClick={actions?.["button-3-3"]}>
      <CircleUserRound aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* SideNavBar (Desktop) */}
      <nav className="bg-surface-container-low dark:bg-surface-container-low border-r border-outline-variant hidden md:flex flex-col fixed left-0 top-touch-target h-[calc(100vh-44px)] w-board-width-desktop py-gutter z-40">
      <div className="flex items-center gap-4 px-6 mb-8 mt-4">
      <div className="w-12 h-12 rounded-full bg-surface-variant border border-outline-variant flex items-center justify-center overflow-hidden">
      <img alt="Player Avatar" className="w-full h-full object-cover" data-alt="A futuristic, high-contrast portrait of a digital operator. The subject is illuminated by soft, cool blue neon rim lighting against a deep slate background. The aesthetic is tech-forward, crisp, and professional, perfectly aligning with a minimalist, high-performance gaming environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVf-l0vRn7-eQVqoj-0XUyr0K8cgGtmKI-kSoexUjj3VipnkhvuxeYtDGsBJ-uf4OjvgpgXP4RQnxwh1rL75WDR6ZDVwoIdRooDxH9HAyA60HM5zOyLPEqNAIcViz-EVIQ7DnC35ms8IbPuxfj2UO2VUaVvMgEzcIcAxGiyFgqVIQPCbM8gjMuFCu_NcFh4Jv68bx2bKa8Y5uix-z7qLUhHBg3On_e9gqdBBmFGLhIRqdl-D0fezmc02DMuQNG0vAaq1FAcQm4A3Y4" />
      </div>
      <div>
      <h3 className="font-headline-md text-headline-md font-bold text-primary">OPERATOR_01</h3>
      <p className="font-label-caps text-label-caps text-on-surface-variant">Level 42 Elite</p>
      </div>
      </div>
      <div className="flex-1 flex flex-col gap-2">
      <a className="flex items-center gap-4 py-3 text-primary border-l-2 border-primary bg-surface-bright pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle  data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Game</span>
      </a>
      <a className="flex items-center gap-4 py-3 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Statistics</span>
      </a>
      <a className="flex items-center gap-4 py-3 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">History</span>
      </a>
      <a className="flex items-center gap-4 py-3 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Leaderboards</span>
      </a>
      <a className="flex items-center gap-4 py-3 text-on-surface-variant pl-4 hover:bg-surface-variant hover:text-on-surface transition-colors" href="#">
      <Settings aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Settings</span>
      </a>
      </div>
      <div className="px-6 mt-auto">
      <button className="w-full h-touch-target flex items-center justify-center font-label-caps text-label-caps border border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors rounded" type="button" data-action-id="upgrade-pro-4" onClick={actions?.["upgrade-pro-4"]}>
              UPGRADE PRO
            </button>
      </div>
      </nav>
      {/* Main Content Canvas */}
      <main className="flex-1 w-full md:pl-[400px] pt-touch-target pb-16 md:pb-0 min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Subtle Tetris Pattern Background */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{backgroundImage: "radial-gradient(circle at 2px 2px, #3e484f 1px, transparent 0)", backgroundSize: "24px 24px"}}></div>
      <div className="relative z-10 w-full max-w-sm px-margin-mobile flex flex-col items-center">
      {/* Logo / Title Area */}
      <div className="mb-12 text-center flex flex-col items-center">
      <div className="w-16 h-16 mb-6 border-2 border-primary rotate-45 flex items-center justify-center shadow-[0_0_12px_rgba(142,213,255,0.4)]">
      <div className="w-8 h-8 bg-primary-container"></div>
      </div>
      <h1 className="font-display-score text-display-score text-primary mb-2 tracking-tighter">TETRA</h1>
      <h2 className="font-headline-md text-headline-md text-on-surface-variant uppercase tracking-widest">Precision</h2>
      </div>
      {/* Menu Buttons */}
      <div className="flex flex-col gap-4 w-full">
      <button className="w-full h-touch-target flex items-center justify-center font-label-caps text-label-caps border border-outline-variant bg-transparent text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-colors rounded relative overflow-hidden group" type="button" data-action-id="new-game-5" onClick={actions?.["new-game-5"]}>
      <span className="relative z-10">New Game</span>
      <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 shadow-[0_0_12px_rgba(142,213,255,0.4)] transition-opacity"></div>
      </button>
      <button className="w-full h-touch-target flex items-center justify-center font-label-caps text-label-caps border border-outline-variant bg-transparent text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-colors rounded relative overflow-hidden group" type="button" data-action-id="continue-6" onClick={actions?.["continue-6"]}>
      <span className="relative z-10">Continue</span>
      </button>
      <button className="w-full h-touch-target flex items-center justify-center font-label-caps text-label-caps border border-outline-variant bg-transparent text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-colors rounded relative overflow-hidden group" type="button" data-action-id="high-scores-7" onClick={actions?.["high-scores-7"]}>
      <span className="relative z-10">High Scores</span>
      </button>
      <button className="w-full h-touch-target flex items-center justify-center font-label-caps text-label-caps border border-outline-variant bg-transparent text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-colors rounded relative overflow-hidden group" type="button" data-action-id="controls-8" onClick={actions?.["controls-8"]}>
      <span className="relative z-10">Controls</span>
      </button>
      </div>
      </div>
      </main>
      {/* BottomNavBar (Mobile) */}
      <nav className="bg-surface-container dark:bg-surface-container border-t border-outline-variant fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 px-4 md:hidden rounded-t-xl">
      <a className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1 hover:text-primary transition-colors scale-95 duration-100" href="#">
      <Gamepad2 data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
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
