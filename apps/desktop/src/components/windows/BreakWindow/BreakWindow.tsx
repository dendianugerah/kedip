import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { motion, useReducedMotion } from "motion/react";
import { Plus, X } from "lucide-react";
import { EyeMark } from "@/components/Brand";

import { Button } from "@/components/ui/button";
import { formatTime } from "@/lib/format";
import { useTimerState } from "@/lib/useTimerState";

const IDLE_MS = 3000;
const ESC_WINDOW_MS = 800;

export function BreakWindow() {
  const initialTime = Number(new URLSearchParams(window.location.search).get("time") ?? 20_000);
  const timer = useTimerState();
  const timeRemaining = timer?.phase === "Break" ? timer.time_remaining_ms : initialTime;
  const reducedMotion = useReducedMotion();
  const [idle, setIdle] = useState(false);
  const [escapePending, setEscapePending] = useState(false);

  useEffect(() => {
    let lastActivity = performance.now();
    let firstEscape: number | undefined;
    let escapeTimer: ReturnType<typeof setTimeout> | undefined;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;

    const checkIdle = () => {
      const delay = IDLE_MS - (performance.now() - lastActivity);
      if (delay > 0) {
        idleTimer = setTimeout(checkIdle, delay);
      } else {
        idleTimer = undefined;
        setIdle(true);
      }
    };
    const activity = () => {
      lastActivity = performance.now();
      if (idleTimer === undefined) {
        setIdle(false);
        idleTimer = setTimeout(checkIdle, IDLE_MS);
      }
    };
    const keyDown = (event: KeyboardEvent) => {
      activity();
      if (event.key !== "Escape" || event.repeat) return;
      const now = performance.now();
      if (firstEscape !== undefined && now - firstEscape <= ESC_WINDOW_MS) {
        firstEscape = undefined;
        clearTimeout(escapeTimer);
        setEscapePending(false);
        void invoke("skip_break").catch(console.error);
      } else {
        firstEscape = now;
        setEscapePending(true);
        clearTimeout(escapeTimer);
        escapeTimer = setTimeout(() => setEscapePending(false), ESC_WINDOW_MS);
      }
    };

    activity();
    window.addEventListener("pointermove", activity);
    window.addEventListener("pointerdown", activity);
    window.addEventListener("keydown", keyDown);
    return () => {
      window.removeEventListener("pointermove", activity);
      window.removeEventListener("pointerdown", activity);
      window.removeEventListener("keydown", keyDown);
      clearTimeout(idleTimer);
      clearTimeout(escapeTimer);
    };
  }, []);

  return (
    <motion.main
      className={`break-surface fixed inset-0 flex items-center justify-center select-none text-white ${idle ? "cursor-none" : ""}`}
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <div className="break-scene" aria-hidden="true" />
      <div className="break-topline">
        <EyeMark />
        <span>20 MINUTES IN. 20 SECONDS OUT.</span>
      </div>
      <div className="break-content flex flex-col items-center text-center px-6">
        <span className="break-eyebrow">A CHANGE OF PERSPECTIVE</span>
        <h1 className="break-heading">
          Look up.
          <br />
          Breathe out.
        </h1>
        <p className="break-description">
          Find something 20 feet (6 meters) away.
          <br />
          Let your eyes focus on that, not this.
        </p>
        <p className="break-countdown tabular-nums">{formatTime(timeRemaining)}</p>
        <div
          className={`mt-10 flex flex-col items-center motion-safe:transition-opacity motion-safe:duration-300 focus-within:opacity-100 focus-within:pointer-events-auto ${idle ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        >
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => invoke("add_break_time", { extraMs: 60_000 }).catch(console.error)}
              className="break-action"
            >
              <Plus /> Add 1 min
            </Button>
            <Button
              variant="ghost"
              onClick={() => invoke("skip_break").catch(console.error)}
              className="break-action"
            >
              <X /> End break
            </Button>
          </div>
          <p className={`break-escape ${escapePending ? "escape-pending" : ""}`}>
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-xs">Esc</kbd>
            {escapePending ? " again to end the break" : " twice to end the break"}
          </p>
        </div>
      </div>
    </motion.main>
  );
}
