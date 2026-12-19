import { useEffect, useRef, useState } from "react"
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react"
import { GithubIcon } from "./components/ui/GithubIcon"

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
        strokeWidth="4"
      />
      <circle cx="36" cy="20" r="10" fill="currentColor" />
      <circle cx="39" cy="17" r="2" fill="var(--paper)" />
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

function BreakExperience({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [seconds, setSeconds] = useState(20)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal()
    if (!open) dialog.current?.close()
  }, [open])
  useEffect(() => {
    if (!open || paused || seconds === 0) return
    const id = window.setInterval(
      () => setSeconds((value) => Math.max(0, value - 1)),
      1000
    )
    return () => clearInterval(id)
  }, [open, paused, seconds])
  const close = () => {
    dialog.current?.close()
    onClose()
  }
  return (
    <dialog
      ref={dialog}
      className="break-experience"
      aria-labelledby="break-title"
      onCancel={(event) => { event.preventDefault(); close() }}
      onClose={onClose}
    >
      <div className="break-landscape" />
      <header>
        <Logo />
        <span>YOUR 20-SECOND CHANGE OF PERSPECTIVE</span>
        <button autoFocus onClick={close} aria-label="Close break preview">
          <X size={22} />
        </button>
      </header>
      <div className="experience-center">
        <span className="mono">
          {seconds === 0
            ? "BREAK COMPLETE"
            : paused
              ? "TAKE YOUR TIME"
              : "NOW, LOOK BEYOND YOUR SCREEN"}
        </span>
        <h2 id="break-title">
          {seconds === 0 ? (
            <>
              Welcome
              <br />
              back.
            </>
          ) : (
            <>
              The world
              <br />
              can wait.
            </>
          )}
        </h2>
        <p>
          {seconds === 0
            ? "A small break. A fresh start."
            : "Find something 20 feet (6 meters) away.\nLet your eyes focus on that, not this."}
        </p>
        <div
          className="experience-count"
          aria-label={`${seconds} seconds remaining`}
        >
          00:{String(seconds).padStart(2, "0")}
        </div>
        <div className="experience-actions">
          {seconds > 0 ? (
            <button onClick={() => setPaused(!paused)}>
              {paused ? <Play size={14} /> : <Pause size={14} />}{" "}
              {paused ? "Resume" : "Pause"}
            </button>
          ) : (
            <button onClick={close}>
              Back to Kedip <ArrowRight size={14} />
            </button>
          )}
          <button
            onClick={() => {
              setSeconds(20)
              setPaused(false)
            }}
          >
            <RotateCcw size={14} /> Start over
          </button>
        </div>
      </div>
      <footer>
        <span>THIS IS A PREVIEW. THE APP REMINDS YOU AUTOMATICALLY.</span>
        <span>20 MIN / 20 FT / 20 SEC</span>
      </footer>
    </dialog>
  )
}

type View = "focus" | "reminder" | "rest"
const VIEWS: { id: View; number: string; label: string }[] = [
  { id: "focus", number: "01", label: "Do your thing" },
  { id: "reminder", number: "02", label: "Get a nudge" },
  { id: "rest", number: "03", label: "Look away" },
]

function DesktopPreview({ startBreak }: { startBreak: () => void }) {
  const [view, setView] = useState<View>("focus")
  const [paused, setPaused] = useState(false)
  const [notice, setNotice] = useState("")
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const choose = (next: View, focus = false) => {
    setView(next)
    setNotice("")
    if (focus) tabs.current[VIEWS.findIndex((v) => v.id === next)]?.focus()
  }
  const dismissReminder = (message: string) => {
    choose("focus", true)
    setNotice(message)
  }
  return (
    <section
      className="product-section"
      id="experience"
      aria-labelledby="product-heading"
    >
      <div className="section-top">
        <span className="mono">01 / MEET YOUR NEW DESKTOP HABIT</span>
        <span className="mono">LESS INTERRUPTING. MORE LIVING.</span>
      </div>
      <div className="product-heading">
        <h2 id="product-heading">
          Small app.
          <br />
          <span>Big perspective.</span>
        </h2>
        <p>
          It stays out of your way.
          <br />
          Until it’s time to look away.
        </p>
      </div>
      <div className="product-layout">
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
                role="tab"
                id={`tab-${tab.id}`}
                aria-controls={`panel-${tab.id}`}
                aria-selected={view === tab.id}
                tabIndex={view === tab.id ? 0 : -1}
                onClick={() => choose(tab.id)}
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
                  choose(VIEWS[next].id, true)
                }}
              >
                <span>{tab.number}</span>
                <strong>{tab.label}</strong>
                <ArrowUpRight size={18} />
              </button>
            ))}
          </div>
          <p className="product-explainer">
            {view === "focus"
              ? "One quiet timer in your menu bar. Your work gets the screen time. Kedip keeps the time."
              : view === "reminder"
                ? "A heads-up before every break. Finish your thought, snooze for five, or skip. You’re in control."
                : "Twenty seconds to focus on something further away. Then pick up right where you left off."}
          </p>
          <span className="demo-label">
            <span /> LIVE, CLICKABLE PREVIEW
          </span>
          <p className="demo-notice" role="status">
            {notice}
          </p>
        </div>
        <div className="desktop-stage">
          <div className="desktop-menubar">
            <span>● &nbsp; Finder &nbsp; File &nbsp; Edit</span>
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
              {tab.id === "focus" && (
                <div className="mini-app">
                  <div className="mini-titlebar">
                    <span>
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>kedip / overview</span>
                    <Eye />
                  </div>
                  <div className="mini-body">
                    <span className="mono">
                      {paused ? "REMINDERS PAUSED" : "FOCUS MODE"}
                    </span>
                    <p className="mini-time">
                      18:42<span>until your next break</span>
                    </p>
                    <div className="mini-track">
                      <span />
                    </div>
                    <div className="mini-schedule">
                      <span>20 min focus</span>
                      <span>20 sec rest</span>
                    </div>
                    <button className="mini-primary" onClick={startBreak}>
                      Take a break now <ArrowUpRight size={15} />
                    </button>
                    <button
                      className="mini-pause"
                      onClick={() => setPaused(!paused)}
                    >
                      {paused ? <Play size={12} /> : <Pause size={12} />}{" "}
                      {paused ? "Resume reminders" : "Pause reminders"}
                    </button>
                  </div>
                </div>
              )}
              {tab.id === "reminder" && (
                <div className="mini-notification">
                  <div>
                    <Eye />
                    <span>TIME TO CHANGE YOUR FOCUS</span>
                    <strong>00:30</strong>
                  </div>
                  <h3>There’s more out there.</h3>
                  <p>Your eye break starts in 30 seconds.</p>
                  <footer>
                    <button onClick={startBreak}>
                      Break now <ArrowUpRight size={12} />
                    </button>
                    <button
                      onClick={() =>
                        dismissReminder(
                          "Snoozed. Five more minutes to finish that thought."
                        )
                      }
                    >
                      Snooze 5 min
                    </button>
                    <button
                      onClick={() =>
                        dismissReminder("Break skipped. Back to your flow.")
                      }
                    >
                      Skip
                    </button>
                  </footer>
                </div>
              )}
              {tab.id === "rest" && (
                <div className="mini-rest">
                  <Eye />
                  <span className="mono">A CHANGE OF PERSPECTIVE</span>
                  <h3>
                    Look up.
                    <br />
                    Breathe out.
                  </h3>
                  <span className="rest-digits">00:20</span>
                  <button onClick={startBreak}>
                    Try a real 20-second break <Maximize2 size={13} />
                  </button>
                </div>
              )}
            </div>
          ))}
          <span className="scene-caption">A LITTLE WINDOW TO THE OUTSIDE.</span>
        </div>
      </div>
    </section>
  )
}

function Hero({ startBreak }: { startBreak: () => void }) {
  const [blink, setBlink] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const eyes = useRef<HTMLButtonElement>(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-intro">
        <span className="mono">
          <span className="live-dot" /> AN EYE BREAK. NOT ANOTHER PRODUCTIVITY
          APP.
        </span>
        <span className="hero-index mono">EST. 20—20—20</span>
      </div>
      <div className="hero-headline">
        <h1 id="hero-title">
          Look up<span className="orange">.</span>
        </h1>
        <div className="hero-side">
          <p>
            There’s a whole world
            <br />
            beyond your tabs.
          </p>
          <span className="mono">KEDIP REMINDS YOU TO SEE IT.</span>
        </div>
      </div>
      <div className="hero-stage">
        <div className="hero-stage-grid" aria-hidden="true" />
        <span className="stage-corner mono">
          FOR THE HUMAN
          <br />
          BEHIND THE SCREEN.
        </span>
        <span className="stage-top-right mono">
          20 MINUTES IN.
          <br />
          20 SECONDS OUT.
        </span>
        <button
          ref={eyes}
          className={`optical-object ${blink ? "blink" : ""}`}
          aria-label="Blink the eyes"
          onPointerMove={(event) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
              return
            const bounds = event.currentTarget.getBoundingClientRect()
            eyes.current?.style.setProperty(
              "--x",
              `${Math.max(-25, Math.min(25, (event.clientX - bounds.left - bounds.width / 2) / 8))}px`
            )
            eyes.current?.style.setProperty(
              "--y",
              `${Math.max(-15, Math.min(15, (event.clientY - bounds.top - bounds.height / 2) / 8))}px`
            )
          }}
          onPointerLeave={() => {
            eyes.current?.style.setProperty("--x", "0px")
            eyes.current?.style.setProperty("--y", "0px")
          }}
          onClick={() => {
            setBlink(true)
            clearTimeout(timer.current)
            timer.current = setTimeout(() => setBlink(false), 350)
          }}
        >
          <span className="sculpture-eye">
            <span className="iris">
              <span />
            </span>
          </span>
          <span className="sculpture-eye">
            <span className="iris">
              <span />
            </span>
          </span>
        </button>
        <div className="blink-caption mono" aria-live="polite">
          {blink
            ? "BETTER ALREADY."
            : "THEY’VE BEEN LOOKING AT YOU. CLICK TO BLINK."}
          <span>↗</span>
        </div>
        <div className="hero-stage-footer">
          <span className="stage-note">
            Your screen can wait.
            <br />
            <strong>Your eyes shouldn’t have to.</strong>
          </span>
          <button className="try-button" onClick={startBreak}>
            <span className="play-circle">
              <Play size={17} fill="currentColor" />
            </span>
            <span>
              Take 20 seconds.<small>Try a break, right here.</small>
            </span>
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>
      <div className="hero-bottom">
        <p>
          A free, open-source reminder to look away
          <br />
          every 20 minutes. That’s the whole idea.
        </p>
        <a className="primary-button" href="#download">
          Get Kedip. It’s free. <ArrowDownToLine size={17} />
        </a>
        <a className="explore-link" href="#experience">
          See how it works <ArrowDown size={15} />
        </a>
        <span className="platform-note mono">MACOS / WINDOWS / LINUX</span>
      </div>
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
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timeout.current), [])
  return (
    <section className="download-section" id="download">
      <div className="section-top">
        <span className="mono">03 / PUT A LITTLE SPACE IN YOUR DAY</span>
        <Eye />
      </div>
      <div className="download-main">
        <h2>
          See you
          <br />
          out there<span>↗</span>
        </h2>
        <div className="download-options">
          <p>
            Good for your eyes.
            <br />
            Easy on everything else.
          </p>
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
            Download for {platform} <ArrowDownToLine size={17} />
          </a>
          <span className="mono">FREE & OPEN SOURCE. NO ACCOUNT NEEDED.</span>
          <a className="install-help" href={`${GITHUB}#install`}>
            Install help & system notes <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
      <div className="brew-command">
        <span className="mono">THE TERMINAL ROUTE</span>
        <code>{BREW}</code>
        <button
          aria-label="Copy Homebrew command"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(BREW)
              setCopied(true)
              setCopyError(false)
              clearTimeout(timeout.current)
              timeout.current = setTimeout(() => setCopied(false), 2500)
            } catch {
              setCopyError(true)
            }
          }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
        <span role="status" className="sr-only">
          {copied
            ? "Homebrew command copied."
            : copyError
              ? "Copy failed. Select the command and copy it manually."
              : ""}
        </span>
      </div>
    </section>
  )
}
const QUESTIONS = [
  [
    "What’s the 20–20–20 rule?",
    "Every 20 minutes, look at something 20 feet (6 meters) away for 20 seconds. A regular change from close-up work. Kedip handles the remembering.",
  ],
  [
    "Can I make it work my way?",
    "Yes. Choose 20–20–20, Pomodoro, Deep Work, or your own schedule. Snooze, skip, or pause reminders whenever you need.",
  ],
  [
    "Does anything leave my computer?",
    "Your schedule stays on your device. There are no accounts, analytics, or telemetry, and reminders work offline. Kedip checks GitHub for app updates on startup.",
  ],
  [
    "Is it really free?",
    "Completely. Free to use, open source under the MIT license, and no subscription. The code is yours to explore on GitHub.",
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
          <a href="#experience">The experience</a>
          <a href="#the-rule">The 20–20–20</a>
          <a href={GITHUB} className="github-link">
            Open source <ArrowUpRight size={12} />
          </a>
        </nav>
        <a href="#download" className="header-download">
          Get the app <ArrowDownToLine size={14} />
        </a>
      </header>
      <main id="main">
        <Hero startBreak={() => setBreakOpen(true)} />
        <DesktopPreview startBreak={() => setBreakOpen(true)} />
        <section className="rule-section" id="the-rule">
          <div className="rule-title">
            <span className="mono">02 / A SIMPLE CHANGE OF FOCUS</span>
            <h2>
              Not a life overhaul.
              <br />
              Just a little look away.
            </h2>
            <Eye />
          </div>
          <div className="rule-grid">
            {[
              [
                "20",
                "MINUTES",
                "Make something great.",
                "Get into your work. Kedip keeps an eye on the time, quietly in your menu bar.",
              ],
              [
                "20",
                "FEET AWAY",
                "Change your focus.",
                "A tree. A window. The other end of the room. Find something a little further away.",
              ],
              [
                "20",
                "SECONDS",
                "Then, back to it.",
                "A short reset for your eyes. No streaks, scores, or a new thing to keep up with.",
              ],
            ].map(([number, unit, title, copy], index) => (
              <div className="rule-item" key={unit}>
                <div className="rule-number">
                  {number}
                  <span>0{index + 1}</span>
                </div>
                <span className="mono">{unit}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </section>
        <Download />
        <section className="faq-section" id="faq">
          <div>
            <span className="mono">A FEW THINGS, BEFORE YOU GO.</span>
            <h2>
              Good
              <br />
              questions.
            </h2>
            <a href={`${GITHUB}/issues`}>
              Ask us something <ArrowUpRight size={14} />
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
        <span className="mono">KEDIP MEANS “BLINK” IN INDONESIAN.</span>
        <a href={GITHUB}>
          <GithubIcon className="github-icon" /> Built in the open{" "}
          <ArrowUpRight size={13} />
        </a>
        <span>Now, go look at something else. ↗</span>
      </footer>
      {breakOpen && (
        <BreakExperience open={breakOpen} onClose={() => setBreakOpen(false)} />
      )}
    </div>
  )
}
