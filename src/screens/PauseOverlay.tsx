// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Pause Overlay
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Play } from "lucide-react";


export type PauseOverlayActionId = "resume-1" | "restart-2" | "exit-to-menu-3";

export interface PauseOverlayProps {
  actions?: Partial<Record<PauseOverlayActionId, () => void>>;
}

export function PauseOverlay({ actions }: PauseOverlayProps) {
  return (
    <>
      {/* Dimmed Background Game State */}
      <div className="absolute inset-0 w-full h-full flex justify-center items-center opacity-20 pointer-events-none">
      {/* Sidebar Left (Desktop) */}
      <div className="hidden md:flex flex-col gap-6 mr-8 w-32">
      <div className="bg-surface-container-low border-t border-primary p-4 h-32 flex flex-col items-center justify-center">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Hold</span>
      {/* Placeholder for held piece */}
      <div className="w-16 h-16 border border-outline-variant border-dashed"></div>
      </div>
      <div className="bg-surface-container-low border-t border-primary p-4 flex flex-col items-start gap-2">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Score</span>
      <span className="font-headline-md text-headline-md text-primary">42,050</span>
      </div>
      </div>
      {/* Central Game Board */}
      <div className="w-[300px] md:w-board-width-desktop h-[600px] md:h-[800px] border border-outline-variant bg-surface relative grid grid-cols-10 grid-rows-20 gap-px p-1">
      {/* Simulated grid lines and active pieces would go here */}
      <div className="absolute bottom-0 left-0 w-full h-1/4 bg-surface-variant opacity-50"></div>
      <div className="absolute bottom-1/4 left-1/4 w-1/2 h-8 bg-primary opacity-40 blur-[12px]"></div>
      </div>
      {/* Sidebar Right (Desktop) */}
      <div className="hidden md:flex flex-col gap-6 ml-8 w-32">
      <div className="bg-surface-container-low border-t border-primary p-4 h-64 flex flex-col items-center justify-start gap-4">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Next</span>
      <div className="w-16 h-16 border border-outline-variant border-dashed"></div>
      <div className="w-12 h-12 border border-outline-variant border-dashed opacity-50"></div>
      </div>
      </div>
      </div>
      {/* Active Pause Overlay */}
      <main className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm px-margin-mobile">
      <div className="flex flex-col items-center w-full max-w-sm">
      {/* Pause Header */}
      <div className="mb-12 flex flex-col items-center gap-2">
      <Circle className="text-primary text-6xl mb-4" aria-hidden={true} focusable="false" />
      <h1 className="font-display-score text-display-score text-primary uppercase tracking-widest text-center">PAUSED</h1>
      <p className="font-body-md text-body-md text-on-surface-variant text-center">Take a breath. Precision awaits.</p>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col w-full gap-gutter">
      <button className="w-full h-touch-target border border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center font-label-caps text-label-caps uppercase gap-2 group" type="button" data-action-id="resume-1" onClick={actions?.["resume-1"]}>
      <Play className="text-xl group-hover:text-on-primary transition-colors" aria-hidden={true} focusable="false" />
                          Resume
                      </button>
      <button className="w-full h-touch-target border border-outline-variant text-on-background hover:border-primary hover:text-primary transition-colors flex items-center justify-center font-label-caps text-label-caps uppercase gap-2 group" type="button" data-action-id="restart-2" onClick={actions?.["restart-2"]}>
      <Circle className="text-xl" aria-hidden={true} focusable="false" />
                          Restart
                      </button>
      <button className="w-full h-touch-target border border-outline-variant text-on-background hover:border-error hover:text-error transition-colors flex items-center justify-center font-label-caps text-label-caps uppercase gap-2 group mt-4" type="button" data-action-id="exit-to-menu-3" onClick={actions?.["exit-to-menu-3"]}>
      <Circle className="text-xl" aria-hidden={true} focusable="false" />
                          Exit to Menu
                      </button>
      </div>
      </div>
      </main>
    </>
  );
}
