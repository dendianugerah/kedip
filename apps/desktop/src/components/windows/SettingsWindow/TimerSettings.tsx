import { Check, ArrowRight, SlidersHorizontal } from "lucide-react";
import type { Preset } from "@/types/timer";
import { PRESETS } from "@/constants/presets";
import { Slider } from "@/components/ui/slider";
interface Props {
  workMinutes: number;
  breakSeconds: number;
  selectedPreset?: string;
  saveState: "idle" | "saving" | "saved" | "error";
  dirty: boolean;
  onWorkChange: (value: number) => void;
  onBreakChange: (value: number) => void;
  onPreset: (preset: Preset) => void;
  onSave: () => void;
}
export function TimerSettings({
  workMinutes,
  breakSeconds,
  selectedPreset,
  saveState,
  dirty,
  onWorkChange,
  onBreakChange,
  onPreset,
  onSave,
}: Props) {
  return (
    <div>
      <div className="page-heading">
        <span className="app-eyebrow">FIND YOUR OWN PACE</span>
        <h1>Your day. Your rhythm.</h1>
        <p className="app-description">A little structure. Plenty of room to make it yours.</p>
      </div>
      <div className="preset-grid">
        {PRESETS.map(({ icon: Icon, ...preset }) => {
          const fullPreset = PRESETS.find((p) => p.name === preset.name)!;
          return (
            <button
              key={preset.name}
              className="preset-card"
              aria-pressed={selectedPreset === preset.name}
              disabled={saveState === "saving"}
              onClick={() => onPreset(fullPreset)}
            >
              <Icon className="size-4" />
              <strong>{preset.name}</strong>
              <small>
                {preset.name === "20-20-20"
                  ? "The little ritual"
                  : preset.name === "Pomodoro"
                    ? "A steady pace"
                    : "Get in the zone"}
              </small>
              {selectedPreset === preset.name && <Check className="preset-check" size={12} />}
            </button>
          );
        })}
      </div>
      <div className="schedule-summary">
        <SlidersHorizontal size={14} />
        <span>{workMinutes} min focus</span>
        <ArrowRight size={13} />
        <span>
          {breakSeconds < 60
            ? `${breakSeconds} sec`
            : `${Number((breakSeconds / 60).toFixed(1))} min`}{" "}
          rest
        </span>
        <span className="schedule-repeat">and repeat.</span>
      </div>
      <div className="app-panel duration-panel">
        <div>
          <div className="duration-label">
            <label id="work-duration">Time to focus</label>
            <span>
              {workMinutes}
              <small> min</small>
            </span>
          </div>
          <Slider
            aria-labelledby="work-duration"
            disabled={saveState === "saving"}
            min={1}
            max={60}
            value={[workMinutes]}
            onValueChange={(values) => onWorkChange(Array.isArray(values) ? values[0] : values)}
          />
          <div className="range-labels">
            <span>1 minute</span>
            <span>60 minutes</span>
          </div>
        </div>
        <div>
          <div className="duration-label">
            <label id="break-duration">Room to breathe</label>
            <span>
              {breakSeconds}
              <small> sec</small>
            </span>
          </div>
          <Slider
            aria-labelledby="break-duration"
            disabled={saveState === "saving"}
            min={5}
            max={600}
            step={5}
            value={[breakSeconds]}
            onValueChange={(values) => onBreakChange(Array.isArray(values) ? values[0] : values)}
          />
          <div className="range-labels">
            <span>5 seconds</span>
            <span>10 minutes</span>
          </div>
        </div>
      </div>
      <button
        className="app-primary schedule-save"
        onClick={onSave}
        disabled={!dirty || saveState === "saving" || saveState === "saved"}
      >
        {saveState === "saved" ? (
          <>
            <Check size={14} /> Rhythm saved
          </>
        ) : saveState === "saving" ? (
          "Saving…"
        ) : (
          "Save my rhythm"
        )}
      </button>
      {saveState === "saved" && (
        <p role="status" className="sr-only">
          Schedule saved.
        </p>
      )}
      {saveState === "error" && (
        <p role="alert" className="app-error">
          Couldn’t save your schedule. Try again.
        </p>
      )}
    </div>
  );
}
