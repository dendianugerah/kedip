import { Keyboard } from "lucide-react";
import { Kbd } from "@/components/ui/kbd";
const groups = [
  {
    label: "WHEN THE REMINDER IS FOCUSED",
    shortcuts: [
      { keys: ["Space"], description: "Take a break now" },
      { keys: ["S"], description: "Snooze for 5 minutes" },
      { keys: ["Esc"], description: "Skip this break" },
    ],
  },
  {
    label: "DURING YOUR BREAK",
    shortcuts: [{ keys: ["Esc", "Esc"], description: "End your break early" }],
  },
];
export function ShortcutsPage() {
  return (
    <div>
      <div className="page-heading">
        <span className="app-eyebrow">KEEP YOUR HANDS ON THE KEYS</span>
        <h1>Fewer clicks. Same control.</h1>
        <p className="app-description">Shortcuts for a reminder that stays out of your way.</p>
      </div>
      {groups.map((group) => (
        <section className="shortcut-group" key={group.label}>
          <h2 className="app-eyebrow">{group.label}</h2>
          <div className="app-panel">
            {group.shortcuts.map((shortcut) => (
              <div className="shortcut-row" key={shortcut.description}>
                <span>{shortcut.description}</span>
                <span>
                  {shortcut.keys.map((key, index) => (
                    <span className="shortcut-key" key={index}>
                      {index > 0 && <small>then</small>}
                      <Kbd>{key}</Kbd>
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
      <p className="day-note">
        <Keyboard size={14} /> Press Esc twice within a moment to end a break.
      </p>
    </div>
  );
}
