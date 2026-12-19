import { useState } from "react";
import { ArrowUpRight, Pause, Play, RotateCcw, Leaf } from "lucide-react";
import { EyeMark } from "@/components/Brand";
import { formatTime } from "@/lib/format";
import type { TimerState } from "@/types/timer";
import { Switch } from "@/components/ui/switch";

interface Props {
  timerState: TimerState;
  onTogglePause: () => Promise<unknown>;
  onBreakNow: () => Promise<unknown>;
  onReset: () => Promise<unknown>;
}
export function StatusCard({ timerState, onTogglePause, onBreakNow, onReset }: Props) {
  const onBreak = timerState.phase === "Break";
  const paused = timerState.is_paused;
  const progress =
    timerState.phase_duration_ms > 0
      ? Math.max(
          0,
          Math.min((1 - timerState.time_remaining_ms / timerState.phase_duration_ms) * 100, 100)
        )
      : 0;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const act = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setError(false);
    try {
      await action();
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div>
      <div className="page-heading">
        <span className="app-eyebrow">A LITTLE SPACE IN YOUR DAY</span>
        <h1>
          {onBreak ? "A change of perspective." : paused ? "On your own time." : "Do your thing."}
        </h1>
        <p className="app-description">
          {onBreak
            ? "Find something further away. We’ll keep the time."
            : paused
              ? "Your reminders are paused. Resume whenever you’re ready."
              : "We’ll let you know when it’s time to look up."}
        </p>
      </div>
      <section
        className={`timer-card ${onBreak ? "timer-card-break" : ""}`}
        aria-label={onBreak ? "Current break" : "Your next break"}
      >
        <div className="timer-scene">
          <EyeMark />
          <span>THERE’S MORE OUT THERE.</span>
          <ArrowUpRight size={20} />
        </div>
        <div className="timer-readout">
          <span className="timer-phase" role="status">
            <span />
            {onBreak ? "BREAK IN PROGRESS" : paused ? "REMINDERS PAUSED" : "FOCUS MODE"}
          </span>
          <div className="timer-count">{formatTime(timerState.time_remaining_ms)}</div>
          <p>
            {onBreak
              ? "remaining in this break"
              : paused
                ? "until a break, once you resume"
                : "until your eyes get a rest"}
          </p>
          <div
            className="timer-progress"
            role="progressbar"
            aria-label={onBreak ? "Break progress" : "Work session progress"}
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="timer-schedule">
            <span>{Math.round(timerState.work_duration_ms / 60_000)} min of focus</span>
            <span>
              {timerState.break_duration_ms < 60_000
                ? `${Math.round(timerState.break_duration_ms / 1000)} sec`
                : `${Math.round(timerState.break_duration_ms / 60_000)} min`}{" "}
              of rest
            </span>
          </div>
        </div>
      </section>
      <div className="timer-actions">
        <button
          className="app-primary"
          disabled={busy}
          onClick={() => void act(onBreak ? onReset : onBreakNow)}
        >
          {onBreak ? "End break early" : "Take a break now"}
          <ArrowUpRight size={15} />
        </button>
        {!onBreak && (
          <button
            className="app-icon-button"
            aria-label="Restart work timer"
            title="Restart work timer"
            disabled={busy}
            onClick={() => void act(onReset)}
          >
            <RotateCcw size={15} />
          </button>
        )}
      </div>
      <div className="pause-row">
        <span>
          {paused ? <Play size={14} /> : <Pause size={14} />}
          <span id="pause-reminders">Pause reminders</span>
        </span>
        <Switch
          checked={paused}
          disabled={onBreak || busy}
          aria-labelledby="pause-reminders"
          onCheckedChange={() => void act(onTogglePause)}
        />
      </div>
      {error && (
        <p role="alert" className="app-error">
          That didn’t go through. Please try again.
        </p>
      )}
      <p className="day-note">
        <Leaf size={13} /> Your screen can wait. Your eyes shouldn’t have to.
      </p>
    </div>
  );
}
