import { useEffect, useRef, useState } from "react"
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react"

const GITHUB = "https://github.com/dendianugerah/kedip"
const RELEASES = `${GITHUB}/releases/latest`
const BREW = "brew install --cask dendianugerah/tap/kedip"

function Eye({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 72 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 20S16 3 36 3s33 17 33 17-13 17-33 17S3 20 3 20Z"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <circle cx="36" cy="20" r="9" fill="currentColor" />
    </svg>
  )
}
function Logo() {
  return (
    <span className="logo">
      <Eye />
      kedip
    </span>
  )
}

function BreakExperience({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [seconds, setSeconds] = useState(20)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  useEffect(() => {
    if (paused || seconds === 0) return
    const timer = window.setInterval(
      () => setSeconds((value) => Math.max(0, value - 1)),
      1000
    )
    return () => clearInterval(timer)
  }, [paused, seconds])
  const close = () => {
    dialog.current?.close()
    onClose()
  }
  return (
    <dialog
      ref={dialog}
      className="break-dialog"
      aria-labelledby="break-heading"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClose={onClose}
    >
      <div className="break-landscape" aria-hidden="true" />
      <header className="break-header">
        <Logo />
        <button autoFocus onClick={close} aria-label="Close break preview">
          <X size={20} />
        </button>
      </header>
      <div className="break-content">
        <span className="break-eyebrow">A moment, just for you.</span>
        <h2 id="break-heading">
          {seconds === 0 ? "A fresh perspective." : "Let your eyes wander."}
        </h2>
        <p>
          {seconds === 0
            ? "A little pause goes a long way. Come back when you’re ready."
            : "Find something 20 feet away. The window, a tree, the other end of the room."}
        </p>
        <div
          className="break-countdown"
          aria-label={`${seconds} seconds remaining`}
        >
          00:{String(seconds).padStart(2, "0")}
        </div>
        <span className="break-status" role="status">
          {seconds === 0
            ? "Your break is complete."
            : paused
              ? "Take your time. Paused."
              : "Nothing to do. Just look away."}
        </span>
        <div className="break-actions">
          {seconds > 0 ? (
            <button onClick={() => setPaused((value) => !value)}>
              {paused ? <Play size={15} /> : <Pause size={15} />}{" "}
              {paused ? "Resume" : "Pause"}
            </button>
          ) : (
            <button onClick={close}>
              Back to Kedip <ArrowUpRight size={15} />
            </button>
          )}
          <button
            onClick={() => {
              setSeconds(20)
              setPaused(false)
            }}
          >
            <RotateCcw size={15} /> Restart
          </button>
        </div>
      </div>
      <footer className="break-footer">
        <span>20 minutes of focus. 20 feet away. 20 seconds for you.</span>
        <span>No rush.</span>
      </footer>
    </dialog>
  )
}

const VIEWS = [
  { id: "focus", label: "In the background" },
  { id: "reminder", label: "A gentle nudge" },
  { id: "rest", label: "A moment away" },
] as const
type View = (typeof VIEWS)[number]["id"]
function DesktopPreview({ startBreak }: { startBreak: () => void }) {
  const [view, setView] = useState<View>("focus")
  const [notice, setNotice] = useState("")
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const choose = (index: number, focus = false) => {
    setView(VIEWS[index].id)
    setNotice("")
    if (focus) tabs.current[index]?.focus()
  }
  const dismiss = (message: string) => {
    choose(0, true)
    setNotice(message)
  }
  return (
    <section
      className="product-section"
      id="experience"
      aria-label="An interactive look at Kedip"
    >
      <div className="desktop-stage">
        <div className="desktop-menubar">
          <span>Finder &nbsp; File &nbsp; Edit &nbsp; View</span>
          <span>
            <Eye /> 09:41
          </span>
        </div>
        {VIEWS.map((tab) => (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            hidden={view !== tab.id}
            className={`preview-panel preview-${tab.id}`}
          >
            {tab.id === "focus" ? (
              <div className="mini-app">
                <div className="mini-title">
                  <span className="window-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>kedip</span>
                  <Eye />
                </div>
                <div className="mini-scene">
                  <span>A little space to refocus.</span>
                </div>
                <div className="mini-body">
                  <div className="mini-status">
                    <span className="live-dot" /> You’re in focus
                  </div>
                  <strong className="mini-timer">18:42</strong>
                  <p>until your next break</p>
                  <div className="mini-progress">
                    <span />
                  </div>
                  <div className="mini-labels">
                    <span>20 min focus</span>
                    <span>20 sec rest</span>
                  </div>
                  <button className="mini-primary" onClick={startBreak}>
                    Take a break now <ArrowUpRight size={15} />
                  </button>
                  <span className="mini-footnote">Your time. Your pace.</span>
                </div>
              </div>
            ) : tab.id === "reminder" ? (
              <div className="preview-notification">
                <div className="notification-top">
                  <Logo />
                  <span>A gentle reminder</span>
                </div>
                <h3>A good time to look away.</h3>
                <p>Finish your thought. Your break is coming up.</p>
                <div>
                  <button className="notification-primary" onClick={startBreak}>
                    Break now
                  </button>
                  <button
                    onClick={() =>
                      dismiss("Snoozed for 5 minutes. Enjoy your focus.")
                    }
                  >
                    Snooze 5 min
                  </button>
                  <button
                    onClick={() =>
                      dismiss("Break skipped. We’ll remind you next time.")
                    }
                  >
                    Skip
                  </button>
                </div>
              </div>
            ) : (
              <div className="preview-rest">
                <Eye />
                <span>A change of focus</span>
                <h3>
                  The world can have
                  <br />
                  your attention, too.
                </h3>
                <p>Twenty seconds. Something further away.</p>
                <button onClick={startBreak}>
                  <Play size={13} /> Take 20 seconds
                </button>
              </div>
            )}
          </div>
        ))}
        <span className="scene-caption">
          A quiet companion for your desktop.
        </span>
      </div>
      <div className="product-controls">
        <div
          className="product-tabs"
          role="tablist"
          aria-label="Explore the Kedip app"
        >
          {VIEWS.map((tab, index) => (
            <button
              key={tab.id}
              ref={(element) => {
                tabs.current[index] = element
              }}
              id={`tab-${tab.id}`}
              role="tab"
              aria-controls={`panel-${tab.id}`}
              aria-selected={view === tab.id}
              tabIndex={view === tab.id ? 0 : -1}
              onClick={() => choose(index)}
              onKeyDown={(event) => {
                let next = index
                if (["ArrowRight", "ArrowDown"].includes(event.key))
                  next = (index + 1) % 3
                else if (["ArrowLeft", "ArrowUp"].includes(event.key))
                  next = (index + 2) % 3
                else if (event.key === "Home") next = 0
                else if (event.key === "End") next = 2
                else return
                event.preventDefault()
                choose(next, true)
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <p className="product-explainer">
          {view === "focus"
            ? "Quietly in your menu bar. Out of your way until it’s time for a break."
            : view === "reminder"
              ? "A small heads-up. Snooze, skip, or take a moment. You’re in control."
              : "Look at something further away. Then pick up right where you left off."}
        </p>
        <p className="demo-notice" role="status">
          {notice}
        </p>
      </div>
    </section>
  )
}

function Hero({ startBreak }: { startBreak: () => void }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <span className="hero-kicker">A little reminder. A better rhythm.</span>
      <h1 id="hero-title">
        A little less screen.
        <br />
        <span>A little more perspective.</span>
      </h1>
      <p>
        Kedip gently reminds you to look away, rest your eyes,
        <br className="desktop-break" /> and make room for the world beyond your
        screen.
      </p>
      <div className="hero-actions">
        <a className="primary-button" href="#download">
          Get Kedip — it’s free <ArrowDownToLine size={15} />
        </a>
        <button className="preview-button" onClick={startBreak}>
          <Play size={12} /> Try a 20-second break
        </button>
      </div>
      <span className="hero-platforms">
        For macOS, Windows & Linux. Free and open source.
      </span>
    </section>
  )
}
function Download() {
  const [platform, setPlatform] = useState(() =>
    /Mac/i.test(navigator.platform)
      ? "macOS"
      : /Win/i.test(navigator.platform)
        ? "Windows"
        : "Linux"
  )
  const [copyState, setCopyState] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <section className="download-section" id="download">
      <div>
        <span className="eyebrow">Made for your everyday.</span>
        <h2>
          Make room for
          <br />a better view.
        </h2>
        <p>
          A small, open-source app.
          <br />
          No accounts. No distractions.
        </p>
      </div>
      <div className="download-options">
        <div className="platform-picker" aria-label="Choose your platform">
          {["macOS", "Windows", "Linux"].map((value) => (
            <button
              key={value}
              aria-pressed={platform === value}
              onClick={() => setPlatform(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <a className="primary-button" href={RELEASES}>
          Download for {platform}
          <ArrowDownToLine size={16} />
        </a>
        <span className="download-note">Free, now and always.</span>
        <a className="install-help" href={`${GITHUB}#install`}>
          Installation & system requirements <ArrowUpRight size={13} />
        </a>
        <div className="brew-command">
          <span>Or, with Homebrew</span>
          <div>
            <code>{BREW}</code>
            <button
              aria-label="Copy Homebrew command"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(BREW)
                  setCopyState("Copied.")
                  clearTimeout(timer.current)
                  timer.current = setTimeout(() => setCopyState(""), 2500)
                } catch {
                  setCopyState("Select the command above to copy it manually.")
                }
              }}
            >
              {copyState === "Copied." ? (
                <Check size={15} />
              ) : (
                <Copy size={15} />
              )}
            </button>
          </div>
          <span role="status">{copyState}</span>
        </div>
      </div>
    </section>
  )
}
const QUESTIONS = [
  [
    "What’s the 20–20–20 rule?",
    "Every 20 minutes, look at something 20 feet (6 meters) away for 20 seconds. A simple change from close-up work. Kedip handles the remembering.",
  ],
  [
    "Can I make it work my way?",
    "Of course. Set your own focus interval and break length, pause reminders whenever you need, or snooze and skip individual breaks.",
  ],
  [
    "Does anything leave my computer?",
    "Your timer and settings stay on your device. No account is needed. Kedip checks GitHub for new app releases.",
  ],
  [
    "Is it really free?",
    "Yes. Kedip is free and open source. You can read the code, suggest an idea, or help make it better on GitHub.",
  ],
]
export default function App() {
  const [breakOpen, setBreakOpen] = useState(false)
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a href="#" aria-label="Kedip home">
          <Logo />
        </a>
        <nav aria-label="Main navigation">
          <a href="#experience">The app</a>
          <a href="#the-rule">How it works</a>
          <a href={GITHUB}>
            GitHub <ArrowUpRight size={12} />
          </a>
        </nav>
        <a href="#download" className="header-download">
          Get Kedip <ArrowDownToLine size={14} />
        </a>
      </header>
      <main id="main">
        <Hero startBreak={() => setBreakOpen(true)} />
        <DesktopPreview startBreak={() => setBreakOpen(true)} />
        <section className="rule-section" id="the-rule">
          <div className="section-heading">
            <span className="eyebrow">The 20–20–20 rule</span>
            <h2>
              A small pause.
              <br />A fresh point of view.
            </h2>
            <p>
              Nothing to track. No goals to hit.
              <br />
              Just a little time for your eyes.
            </p>
          </div>
          <div className="rule-grid">
            {[
              [
                "20",
                "minutes",
                "Settle into your work.",
                "Kedip keeps the time, quietly in your menu bar.",
              ],
              [
                "20",
                "feet away",
                "Let your eyes wander.",
                "A window, a tree, or the other end of the room.",
              ],
              [
                "20",
                "seconds",
                "Then, back to your day.",
                "A brief pause. Pick up right where you left off.",
              ],
            ].map(([number, unit, title, copy]) => (
              <div className="rule-item" key={unit}>
                <div className="rule-number">
                  {number}
                  <span>{unit}</span>
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </section>
        <Download />
        <section className="faq-section" id="faq">
          <div>
            <span className="eyebrow">A few details</span>
            <h2>Good questions.</h2>
            <a href={`${GITHUB}/issues`}>
              Ask us something <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="faq-list">
            {QUESTIONS.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <ChevronDown size={17} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <Logo />
        <span>Kedip means “blink” in Indonesian.</span>
        <a href={GITHUB}>
          Made in the open <ArrowUpRight size={13} />
        </a>
      </footer>
      {breakOpen && <BreakExperience onClose={() => setBreakOpen(false)} />}
    </div>
  )
}
