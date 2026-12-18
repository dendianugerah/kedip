import { useState } from "react";
import { ArrowUpRight, Pause, Play, RotateCcw, Leaf } from "lucide-react";
import { EyeFriend } from "@/components/Brand";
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
        <span className="app-eyebrow">YOUR DAILY BREATHER</span>
        <h1>
          {onBreak ? "A moment for you." : paused ? "On your time." : "Good things take focus."}
        </h1>
        <p className="app-description">
          {onBreak
            ? "Drop your shoulders. Let your eyes wander."
            : paused
              ? "No rush. We’ll be here when you’re ready."
              : "Do your thing. We’ll remember the little breaks."}
        </p>
      </div>
      <section
        className={`timer-card ${onBreak ? "timer-card-break" : ""}`}
        aria-label={onBreak ? "Current break" : "Your next break"}
      >
        <span className="timer-phase" role="status">
          <span />
          {onBreak ? "TAKING A BREATHER" : paused ? "REMINDERS PAUSED" : "YOU’RE IN THE FLOW"}
        </span>
        <div className="timer-count">{formatTime(timerState.time_remaining_ms)}</div>
        <p>
          {onBreak
            ? "of a little less"
            : paused
              ? "until a break, once you resume"
              : "until your eyes get a rest"}
        </p>
        <EyeFriend className="timer-friend" sleepy={onBreak || paused} />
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
        <Leaf size={13} /> A tiny pause is still a good pause.
      </p>
    </div>
  );
}
