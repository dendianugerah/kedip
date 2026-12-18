import { useEffect, useState, type ElementType } from "react";
import { invoke } from "@tauri-apps/api/core";
import { getVersion } from "@tauri-apps/api/app";
import { openUrl } from "@tauri-apps/plugin-opener";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  LayoutDashboard,
  Timer,
  Info,
  Keyboard,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import { Brand, EyeFriend } from "@/components/Brand";
import { PRESETS } from "@/constants/presets";
import { useTimerState } from "@/lib/useTimerState";
import { StatusCard } from "./StatusCard";
import { TimerSettings } from "./TimerSettings";
import { ShortcutsPage } from "./ShortcutsPage";

type Page = "overview" | "schedule" | "shortcuts" | "about";
const NAV: { id: Page; label: string; icon: ElementType }[] = [
  { id: "overview", label: "Your day", icon: LayoutDashboard },
  { id: "schedule", label: "Your rhythm", icon: Timer },
  { id: "shortcuts", label: "Shortcuts", icon: Keyboard },
];
const GITHUB = "https://github.com/dendianugerah/kedip";

export function SettingsWindow() {
  const timerState = useTimerState();
  const [draft, setDraft] = useState<{ workMs: number; breakMs: number } | null>(null);
  const [page, setPage] = useState<Page>("overview");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [appVersion, setAppVersion] = useState("");
  useEffect(() => {
    void getVersion().then(setAppVersion).catch(console.error);
  }, []);
  const workMs = draft?.workMs ?? timerState?.work_duration_ms ?? 1_200_000;
  const breakMs = draft?.breakMs ?? timerState?.break_duration_ms ?? 20_000;
  const selectedPreset = PRESETS.find(
    (preset) => preset.workMs === workMs && preset.breakMs === breakMs
  )?.name;
  const dirty =
    timerState !== null &&
    (workMs !== timerState.work_duration_ms || breakMs !== timerState.break_duration_ms);
  const editSchedule = (workMs: number, breakMs: number) => {
    setDraft({ workMs, breakMs });
    setSaveState("idle");
  };
  const handleSave = async () => {
    setSaveState("saving");
    try {
      await invoke("update_settings", { workDurationMs: workMs, breakDurationMs: breakMs });
      setSaveState("saved");
    } catch {
      setSaveState("error");
    }
  };
  return (
    <div className="app-shell">
      <div className="app-titlebar" data-tauri-drag-region>
        <span data-tauri-drag-region>A LITTLE REMINDER TO LOOK UP</span>
      </div>
      <div className="settings-layout">
        <aside className="app-sidebar">
          <Brand />
          <nav aria-label="Settings navigation">
            {NAV.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setPage(id)}
                aria-current={page === id ? "page" : undefined}
              >
                <Icon size={15} />
                {label}
                {page === id && <span className="nav-dot" />}
              </button>
            ))}
          </nav>
          <div className="sidebar-note">
            <EyeFriend />
            <p>
              Big ideas.
              <br />
              <em>Fresh eyes.</em>
            </p>
            <span>One little break at a time.</span>
          </div>
          <button
            className="about-nav"
            onClick={() => setPage("about")}
            aria-current={page === "about" ? "page" : undefined}
          >
            <Info size={14} /> About Kedip <span>{appVersion ? `v${appVersion}` : ""}</span>
          </button>
        </aside>
        <main className="settings-content">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={page}
              className="settings-page"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
            >
              {page === "overview" &&
                (timerState ? (
                  <StatusCard
                    timerState={timerState}
                    onTogglePause={() => invoke("toggle_pause")}
                    onBreakNow={() => invoke("start_break_now")}
                    onReset={() => invoke("skip_break")}
                  />
                ) : (
                  <p role="status" className="app-muted">
                    Finding your rhythm…
                  </p>
                ))}
              {page === "schedule" && (
                <TimerSettings
                  workMinutes={Math.round(workMs / 60_000)}
                  breakSeconds={Math.round(breakMs / 1000)}
                  selectedPreset={selectedPreset}
                  saveState={saveState}
                  dirty={dirty}
                  onWorkChange={(value) => editSchedule(value * 60_000, breakMs)}
                  onBreakChange={(value) => editSchedule(workMs, value * 1000)}
                  onPreset={(preset) => editSchedule(preset.workMs, preset.breakMs)}
                  onSave={handleSave}
                />
              )}
              {page === "shortcuts" && <ShortcutsPage />}
              {page === "about" && (
                <div className="about-page">
                  <span className="app-eyebrow">SMALL APP. GOOD INTENTIONS.</span>
                  <h1>
                    A little less screen.
                    <br />
                    <em>A little more you.</em>
                  </h1>
                  <p className="app-description">
                    Kedip means “blink” in Indonesian. It’s a gentle reminder to look away, rest
                    your eyes, and make room for the world beyond your screen.
                  </p>
                  <div className="about-values">
                    <span>
                      <Leaf size={16} /> Free & open source
                    </span>
                    <span>
                      <ShieldCheck size={16} /> No accounts. No tracking.
                    </span>
                  </div>
                  <div className="app-panel about-info">
                    {[
                      ["Version", appVersion ? `v${appVersion}` : "…"],
                      ["License", "MIT · Yours to explore"],
                      ["Made for", "macOS · Windows · Linux"],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <span>{label}</span>
                        <span>{value}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    className="app-text-button"
                    onClick={() => void openUrl(GITHUB).catch(console.error)}
                  >
                    Open code. Open invitation. <ArrowUpRight size={14} />
                  </button>
                  <p className="app-footnote">
                    Your schedule stays on your device. Reminders work offline.
                    <br />
                    Kedip checks GitHub for app updates on startup.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
