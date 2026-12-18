import { useEffect, useRef, useState } from "react"
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCheck,
  ChevronDown,
  Clock3,
  Copy,
  Leaf,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from "lucide-react"
import { GithubIcon } from "./components/ui/GithubIcon"

const GITHUB = "https://github.com/dendianugerah/kedip"
const RELEASES = `${GITHUB}/releases/latest`
const BREW = "brew install --cask dendianugerah/tap/kedip"

function Eyes({
  sleepy = false,
  className = "",
}: {
  sleepy?: boolean
  className?: string
}) {
  return (
    <span
      className={`eyes ${sleepy ? "eyes-sleepy" : ""} ${className}`}
      aria-hidden="true"
    >
      <span className="eye">
        <span className="pupil" />
      </span>
      <span className="eye">
        <span className="pupil" />
      </span>
    </span>
  )
}
function Wordmark() {
  return (
    <span className="wordmark">
      <Eyes />
      kedip<span className="wordmark-dot">.</span>
    </span>
  )
}
function EyeGarden() {
  const garden = useRef<HTMLDivElement>(null)
  const [blinking, setBlinking] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timeout.current), [])
  return (
    <div
      className="eye-garden"
      ref={garden}
      onPointerMove={(event) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return
        const rect = event.currentTarget.getBoundingClientRect()
        garden.current?.style.setProperty(
          "--look-x",
          `${((event.clientX - rect.left) / rect.width - 0.5) * 16}px`
        )
        garden.current?.style.setProperty(
          "--look-y",
          `${((event.clientY - rect.top) / rect.height - 0.5) * 12}px`
        )
      }}
      onPointerLeave={() => {
        garden.current?.style.setProperty("--look-x", "0px")
        garden.current?.style.setProperty("--look-y", "0px")
      }}
    >
      <span className="garden-orbit" />
      <span className="garden-orbit orbit-two" />
      <span className="garden-sun" />
      <span className="garden-spark spark-one">✳</span>
      <span className="garden-spark spark-two">✳</span>
      <span className="garden-cloud cloud-one" />
      <span className="garden-cloud cloud-two" />
      <span className="garden-caption">
        a little less screen,
        <br />a little more green.
      </span>
      <div className="garden-hill hill-back" />
      <div className="garden-hill hill-front" />
      <button
        className={`eye-friend ${blinking ? "is-blinking" : ""}`}
        aria-label="Give Kedip a blink"
        onClick={() => {
          setBlinking(true)
          clearTimeout(timeout.current)
          timeout.current = setTimeout(() => setBlinking(false), 700)
        }}
      >
        <Eyes sleepy={blinking} />
        <span className="friend-cheek cheek-left" />
        <span className="friend-cheek cheek-right" />
        <svg viewBox="0 0 60 30" className="friend-smile" aria-hidden="true">
          <path d="M12 8 Q30 29 48 8" />
        </svg>
      </button>
      <span className="blink-note" aria-live="polite">
        {blinking ? "ahh. that’s better." : "psst… click to blink"}
        <span>↖</span>
      </span>
      <div className="garden-notification">
        <span className="mini-friend">
          <Eyes />
        </span>
        <div>
          <strong>Your eyes deserve a breather.</strong>
          <span>Kedip will take it from here.</span>
        </div>
        <span className="notification-dot" />
      </div>
      <span className="garden-flower flower-one">✳</span>
      <span className="garden-flower flower-two">✳</span>
    </div>
  )
}

type DemoView = "focus" | "reminder" | "break"
const demoTabs: { id: DemoView; label: string; note: string }[] = [
  { id: "focus", label: "In the flow", note: "Out of your way. On your side." },
  {
    id: "reminder",
    label: "A gentle nudge",
    note: "A heads-up, not a jump scare.",
  },
  { id: "break", label: "And… exhale", note: "Twenty seconds. All yours." },
]
function ProductDemo() {
  const [view, setView] = useState<DemoView>("focus")
  const [remaining, setRemaining] = useState(20)
  const [running, setRunning] = useState(false)
  const [paused, setPaused] = useState(false)
  const [notice, setNotice] = useState("")
  const finished = remaining === 0
  useEffect(() => {
    if (!running || finished) return
    const id = window.setInterval(
      () => setRemaining((value) => Math.max(0, value - 1)),
      1000
    )
    return () => clearInterval(id)
  }, [running, finished])
  const chooseView = (next: DemoView) => {
    setView(next)
    setRunning(false)
    setRemaining(20)
    setNotice("")
    document.getElementById(`tab-${next}`)?.focus()
  }
  const startBreak = () => {
    chooseView("break")
    setRunning(true)
  }
  return (
    <div className="demo-layout">
      <div
        className="demo-selector"
        role="tablist"
        aria-label="Explore Kedip"
        aria-orientation="vertical"
      >
        {demoTabs.map((tab, index) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            role="tab"
            aria-selected={view === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={view === tab.id ? 0 : -1}
            className={`demo-tab ${view === tab.id ? "active" : ""}`}
            onClick={() => chooseView(tab.id)}
            onKeyDown={(event) => {
              const offset =
                event.key === "ArrowDown" || event.key === "ArrowRight"
                  ? 1
                  : event.key === "ArrowUp" || event.key === "ArrowLeft"
                    ? -1
                    : 0
              if (!offset && event.key !== "Home" && event.key !== "End") return
              event.preventDefault()
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? 2
                    : (index + offset + 3) % 3
              chooseView(demoTabs[next].id)
            }}
          >
            <span className="tab-number">0{index + 1}</span>
            <span>
              <strong>{tab.label}</strong>
              <small>{tab.note}</small>
            </span>
            <ArrowUpRight size={19} />
          </button>
        ))}
        <p className="demo-disclaimer">
          <Monitor size={14} /> An interactive peek. No install needed.
        </p>
      </div>
      <div className="demo-panels">
        {demoTabs.map((tab) => (
          <div
            key={tab.id}
            hidden={view !== tab.id}
            className={`demo-stage stage-${tab.id}`}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
          >
            {view === tab.id && (
              <>
                <div className="demo-desktop-bar">
                  <span>✳</span>
                  <span>Finder</span>
                  <span>File</span>
                  <span>Edit</span>
                  <Eyes />
                  <span>9:41</span>
                </div>
                <div className="desktop-scenery">
                  <span />
                  <span />
                </div>
                {view === "focus" && (
                  <div className="demo-app">
                    <div className="demo-app-title">
                      <span className="window-dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span>your daily breather</span>
                      <Eyes />
                    </div>
                    <div className="demo-app-content">
                      <span className="eyebrow">
                        {paused ? "TAKE YOUR TIME" : "YOU’RE IN THE FLOW"}
                      </span>
                      <h3>
                        {paused ? "On your time." : "Good things take focus."}
                      </h3>
                      <div className="demo-clock">
                        18<span>:</span>42
                      </div>
                      <p>
                        {paused
                          ? "Reminders paused. No rush."
                          : "until a little room to breathe"}
                      </p>
                      <div className="demo-progress">
                        <span />
                      </div>
                      <div className="demo-controls">
                        <button onClick={() => setPaused(!paused)}>
                          {paused ? <Play size={14} /> : <Pause size={14} />}
                          {paused ? "Resume" : "Pause"}
                        </button>
                        <button onClick={startBreak}>
                          Take a break <ArrowUpRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                {view === "reminder" && (
                  <div className="demo-reminder">
                    <div className="reminder-top">
                      <Eyes />
                      <span>KEDIP</span>
                      <span>00:30</span>
                    </div>
                    <h3>A little breather?</h3>
                    <p>Finish that thought. Your eye break starts soon.</p>
                    <div className="reminder-buttons">
                      <button onClick={startBreak}>
                        Break now <ArrowRight size={14} />
                      </button>
                      <button
                        onClick={() => {
                          chooseView("focus")
                          setNotice(
                            "Snoozed. Five more minutes to finish that thought."
                          )
                        }}
                      >
                        Snooze 5 min
                      </button>
                      <button
                        aria-label="Skip demo reminder"
                        onClick={() => {
                          chooseView("focus")
                          setNotice("This break is skipped. Back to your flow.")
                        }}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                )}
                {view === "break" && (
                  <div className="demo-break">
                    <Eyes sleepy />
                    <span className="eyebrow">A MOMENT FOR YOU</span>
                    <h3>
                      {remaining === 0
                        ? "Hello, fresh eyes."
                        : "Look up. Let go."}
                    </h3>
                    <p>
                      {remaining === 0
                        ? "A little reset goes a long way."
                        : "Find something 20 feet away. Let your eyes wander."}
                    </p>
                    <div className="break-counter">
                      {String(remaining).padStart(2, "0")}
                      <span>seconds of a little less</span>
                    </div>
                    <button
                      className="demo-break-button"
                      onClick={() => {
                        if (running && remaining > 0) setRunning(false)
                        else {
                          if (remaining === 0) setRemaining(20)
                          setRunning(true)
                        }
                      }}
                    >
                      {remaining === 0 ? (
                        <RotateCcw size={14} />
                      ) : running ? (
                        <Pause size={14} />
                      ) : (
                        <Play size={14} />
                      )}
                      {remaining === 0
                        ? "One more breather"
                        : running
                          ? "Pause demo"
                          : remaining < 20
                            ? "Resume demo"
                            : "Try a 20-second break"}
                    </button>
                  </div>
                )}
                <span className="demo-stage-label">
                  {view === "break"
                    ? "less looking. more living."
                    : "quietly looking out for you."}
                </span>
              </>
            )}
          </div>
        ))}
        <p className="demo-notice" role="status">
          {notice}
        </p>
      </div>
    </div>
  )
}

function Download() {
  const [platform, setPlatform] = useState("macOS")
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(reset.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BREW)
      setCopied(true)
      setCopyError(false)
      clearTimeout(reset.current)
      reset.current = setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopyError(true)
    }
  }
  return (
    <section
      className="download-section section-shell"
      id="download"
      aria-labelledby="download-title"
    >
      <div className="download-card">
        <div className="download-copy">
          <span className="eyebrow">
            <span className="status-dot" /> A SMALL DOWNLOAD. A GOOD HABIT.
          </span>
          <h2 id="download-title">
            Make room for
            <br />
            <span className="serif">a little less.</span>
          </h2>
          <p>
            Your screen time isn’t going anywhere.
            <br />
            But your eyes can. Every twenty minutes.
          </p>
          <div className="platform-picker" aria-label="Choose your platform">
            {["macOS", "Windows", "Linux"].map((name) => (
              <button
                key={name}
                aria-pressed={platform === name}
                onClick={() => setPlatform(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <a href={RELEASES} className="button button-dark">
            Get Kedip for {platform}
            <ArrowDownToLine size={17} />
          </a>
          <span className="download-file">
            {platform === "macOS"
              ? ".dmg · Apple Silicon & Intel"
              : platform === "Windows"
                ? ".exe / .msi · Windows"
                : ".AppImage / .deb · Linux"}{" "}
            · Free, always.
          </span>
        </div>
        <div className="download-art">
          <span className="download-orbit" />
          <span className="download-orbit second" />
          <span className="app-icon">
            <Eyes />
            <span className="icon-smile">⌣</span>
          </span>
          <span className="download-art-note">
            see you on the other
            <br />
            side of the screen. ↗
          </span>
          <span className="download-star">✳</span>
        </div>
        <div className="brew-line">
          <Terminal size={15} />
          <code>{BREW}</code>
          <button
            onClick={copy}
            aria-label={
              copied
                ? "Install command copied"
                : "Copy Homebrew install command"
            }
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
          <span role="status">
            {copied
              ? "Copied!"
              : copyError
                ? "Select the command to copy."
                : "or, the terminal way"}
          </span>
        </div>
      </div>
      <p className="release-note">
        Early days, thoughtful updates. Best tested on macOS; Windows and Linux
        may have rough edges.{" "}
        <a href={`${GITHUB}#install`}>
          Install help <ArrowUpRight size={12} />
        </a>
      </p>
    </section>
  )
}
const questions = [
  [
    "What’s the 20-20-20 thing?",
    "Every 20 minutes, look at something about 20 feet (6 meters) away for 20 seconds. It’s a simple way to give your eyes a regular break from close-up screen work. Kedip takes care of the remembering.",
  ],
  [
    "Will it interrupt my flow?",
    "Kedip gives you a 30-second heads-up before a break. You can start early, snooze for five minutes, or skip it. Pause reminders whenever you need to. You’re in charge, not the timer.",
  ],
  [
    "Is it really free?",
    "Yes. Free to download, free to use, and open source under the MIT license. No subscriptions, premium tiers, or accounts. Just a small, useful thing for your desktop.",
  ],
  [
    "Does anything leave my computer?",
    "Your schedule stays on your device. There are no accounts, analytics, or telemetry, and reminders work offline. The app checks GitHub for updates when it starts.",
  ],
  [
    "Can I find my own rhythm?",
    "Absolutely. Choose the 20-20-20 preset, Pomodoro, or Deep Work, or customize work periods from 1 to 60 minutes and breaks from 5 seconds to 10 minutes in Settings.",
  ],
]
export default function App() {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header section-shell">
        <a href="#" aria-label="Kedip home">
          <Wordmark />
        </a>
        <nav aria-label="Main navigation">
          <a href="#how-it-works">The little ritual</a>
          <a href="#peek">Take a peek</a>
          <a href="#faq">Good questions</a>
        </nav>
        <a className="header-download" href="#download">
          Get Kedip <ArrowDownToLine size={15} />
        </a>
      </header>
      <main id="main">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="status-dot" /> YOUR FRIENDLY NEIGHBORHOOD EYE
              REMINDER
            </span>
            <h1 id="hero-title">
              Big ideas.
              <br />
              <span className="serif">Fresh eyes.</span>
              <svg
                className="hero-underline"
                viewBox="0 0 360 20"
                aria-hidden="true"
              >
                <path d="M3 12 Q140 -3 355 9 M70 18 Q220 7 320 14" />
              </svg>
            </h1>
            <p>
              For eyes with too many tabs open.
              <br />
              Kedip gives you a gentle nudge to look away,
              <br className="desktop-only" /> breathe a little, and come back
              brighter.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#download">
                Give your eyes a break <ArrowDownToLine size={17} />
              </a>
              <a className="text-link" href="#peek">
                Meet Kedip <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-footnote">
              <span>
                <CheckCheck size={14} />
                Free & open source
              </span>
              <span className="footnote-dot">·</span>
              <span>Mac, Windows & Linux</span>
            </div>
          </div>
          <div className="hero-art">
            <EyeGarden />
            <div className="hero-art-label">
              <span>MADE FOR LIFE BEYOND THE SCREEN</span>
              <span>
                20 · 20 · 20 <Sparkles size={13} />
              </span>
            </div>
          </div>
        </section>
        <div className="belief-strip">
          <div className="section-shell">
            <span>A tiny app for a very human habit.</span>
            <span>
              <Leaf size={16} /> A little less screen time
            </span>
            <span>
              <ShieldCheck size={16} /> No accounts. No tracking.
            </span>
            <span>
              <Clock3 size={16} /> Just twenty seconds
            </span>
          </div>
        </div>
        <section
          className="ritual-section section-shell"
          id="how-it-works"
          aria-labelledby="ritual-title"
        >
          <div className="section-heading">
            <span className="eyebrow">THE LITTLE RITUAL</span>
            <h2 id="ritual-title">
              Small pause.
              <br />
              <span className="serif">Lovely difference.</span>
            </h2>
            <p>
              You remember the big things.
              <br />
              We’ll remember the little breaks.
            </p>
          </div>
          <div className="ritual-grid">
            {[
              {
                unit: "minutes",
                title: "Do your thing.",
                copy: "Design, write, build, get wonderfully lost in it. Kedip keeps time quietly in your tray.",
                style: "ritual-sage",
                icon: <Monitor size={21} />,
              },
              {
                unit: "feet away",
                title: "Change the view.",
                copy: "A friendly nudge to find something a little further away. A tree. A cloud. Anything but a tab.",
                style: "ritual-peach",
                icon: <Leaf size={21} />,
              },
              {
                unit: "seconds",
                title: "Come back fresh.",
                copy: "Let your eyes rest. Drop your shoulders. Then get back to the good stuff, on your terms.",
                style: "ritual-lilac",
                icon: <Sparkles size={21} />,
              },
            ].map((item, index) => (
              <article key={item.unit} className={`ritual-card ${item.style}`}>
                <div className="ritual-top">
                  <span>0{index + 1}</span>
                  {item.icon}
                </div>
                <div className="ritual-number">
                  20<span>{item.unit}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className="peek-section section-shell"
          id="peek"
          aria-labelledby="peek-title"
        >
          <div className="section-heading heading-row">
            <div>
              <span className="eyebrow">LESS FUSS. MORE FEEL-GOOD.</span>
              <h2 id="peek-title">
                A quiet little helper.
                <br />
                <span className="serif">Not another distraction.</span>
              </h2>
            </div>
            <span className="hand-note">go on, try it out ↙</span>
          </div>
          <ProductDemo />
        </section>
        <section className="manifesto section-shell">
          <span className="manifesto-flower" aria-hidden="true">
            ✳
          </span>
          <span className="eyebrow">BUILT SMALL, ON PURPOSE</span>
          <h2>
            No streaks to keep.
            <br />
            No scores to chase.
            <br />
            <span className="serif">Just you, feeling better.</span>
          </h2>
          <p>
            No sign-up. No cloud. No guilt trip.
            <br />
            Just a free, open-source reminder that the world
            <br className="desktop-only" /> is a little bigger than your screen.
          </p>
          <a href={GITHUB} className="text-link">
            <GithubIcon className="github-icon" /> Open code. Open invitation.{" "}
            <ArrowUpRight size={15} />
          </a>
        </section>
        <Download />
        <section
          className="faq-section section-shell"
          id="faq"
          aria-labelledby="faq-title"
        >
          <div>
            <span className="eyebrow">WONDERING SOMETHING?</span>
            <h2 id="faq-title">
              Good
              <br />
              <span className="serif">questions.</span>
            </h2>
            <p>
              Still curious?{" "}
              <a href={`${GITHUB}/issues`}>
                Say hello <ArrowUpRight size={13} />
              </a>
            </p>
          </div>
          <div className="faq-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <ChevronDown size={18} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer section-shell">
        <div className="footer-top">
          <a href="#" aria-label="Back to top">
            <Wordmark />
          </a>
          <span>A little reminder to look up.</span>
          <a href={GITHUB}>
            <GithubIcon className="github-icon" /> GitHub{" "}
            <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>Made with care. For your eyes.</span>
          <span>“Kedip” means “blink” in Indonesian.</span>
          <a href={`${GITHUB}/blob/main/LICENSE`}>Open source, always.</a>
        </div>
      </footer>
    </div>
  )
}
