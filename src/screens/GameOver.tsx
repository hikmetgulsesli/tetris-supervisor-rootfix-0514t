// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Over
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Menu } from "lucide-react";


export type GameOverActionId = "play-again-1" | "main-menu-2";

export interface GameOverProps {
  actions?: Partial<Record<GameOverActionId, () => void>>;
}

export function GameOver({ actions }: GameOverProps) {
  return (
    <>
      {/* Subtle Background Overlay of Final Board State */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{backgroundImage: "linear-gradient(to bottom, transparent, rgba(15, 20, 24, 0.9)), url('data:image/svg+xml,%3Csvg width=\\'40\\' height=\\'40\\' viewBox=\\'0 0 40 40\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cpath d=\\'M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20z\\' fill=\\'%23334155\\' fillOpacity=\\'0.2\\' fillRule=\\'evenodd\\'/%3E%3C/svg%3E')"}}>
      {/* Abstract representation of board */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-board-width-desktop h-2/3 border-t border-l border-r border-outline-variant opacity-50 flex flex-col justify-end p-grid-unit">
      {/* Fake blocks */}
      <div className="w-full h-8 bg-surface-variant border border-outline-variant mb-1"></div>
      <div className="w-3/4 h-8 bg-surface-variant border border-outline-variant mb-1 ml-auto"></div>
      <div className="w-1/2 h-8 bg-surface-variant border border-outline-variant mb-1"></div>
      </div>
      </div>
      {/* Main Content Container */}
      <main className="relative z-10 w-full max-w-md px-margin-mobile md:px-margin-desktop flex flex-col items-center">
      {/* Game Over Header */}
      <div className="text-center mb-8 w-full">
      <h1 className="font-display-score text-display-score text-error tracking-tighter mb-2" style={{textShadow: "0 0 24px rgba(255, 180, 171, 0.3)"}}>GAME OVER</h1>
      <p className="font-body-md text-body-md text-on-surface-variant">OPERATOR_01 // RUN TERMINATED</p>
      </div>
      {/* Statistics Card */}
      <div className="w-full bg-surface-container border border-outline-variant p-6 mb-8 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
      <div className="flex flex-col gap-6">
      {/* Final Score */}
      <div className="flex flex-col items-center border-b border-outline-variant pb-6">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mb-1">Final Score</span>
      <span className="font-display-score text-display-score text-primary">142,850</span>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 text-center">
      <div>
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block mb-1">Levels Reached</span>
      <span className="font-headline-md text-headline-md text-on-surface">14</span>
      </div>
      <div>
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block mb-1">Total Lines</span>
      <span className="font-headline-md text-headline-md text-on-surface">128</span>
      </div>
      </div>
      </div>
      </div>
      {/* Action Buttons */}
      <div className="w-full flex flex-col gap-4">
      {/* Primary Action */}
      <button className="w-full h-touch-target flex items-center justify-center gap-2 border border-outline-variant bg-transparent text-primary hover:bg-primary hover:text-on-primary transition-colors font-label-caps text-label-caps uppercase tracking-widest group" type="button" data-action-id="play-again-1" onClick={actions?.["play-again-1"]}>
      <Circle  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
                      Play Again
                  </button>
      {/* Secondary Action */}
      <button className="w-full h-touch-target flex items-center justify-center gap-2 border border-outline-variant bg-transparent text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors font-label-caps text-label-caps uppercase tracking-widest" type="button" data-action-id="main-menu-2" onClick={actions?.["main-menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
                      Main Menu
                  </button>
      </div>
      </main>
    </>
  );
}
