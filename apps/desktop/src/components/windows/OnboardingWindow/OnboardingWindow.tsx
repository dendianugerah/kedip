import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { AnimatePresence } from "motion/react";
import { Bell, Leaf, Sparkles } from "lucide-react";
import { Brand, EyeFriend } from "@/components/Brand";
import { Kbd } from "@/components/ui/kbd";
import { OnboardingStepContainer } from "./OnboardingStepContainer";
const WORK_OPTIONS = [5, 10, 20, 25, 50];
const BREAK_OPTIONS = [15, 20, 30, 60, 300];
export function OnboardingWindow({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [workMinutes, setWorkMinutes] = useState(20);
  const [breakSeconds, setBreakSeconds] = useState(20);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const handleComplete = async () => {
    setLoading(true);
    setFailed(false);
    try {
      await invoke("complete_onboarding", {
        workDurationMs: workMinutes * 60_000,
        breakDurationMs: breakSeconds * 1000,
      });
      onComplete();
    } catch {
      setFailed(true);
      setLoading(false);
    }
  };
  const breakLabel = breakSeconds >= 60 ? `${breakSeconds / 60} min` : `${breakSeconds} sec`;
  return (
    <div className="app-shell onboarding-shell">
      <div className="app-titlebar" data-tauri-drag-region>
        <span data-tauri-drag-region>HELLO, FRESH EYES</span>
      </div>
      <header className="onboarding-header">
        <Brand />
        <div className="onboarding-steps" aria-label={`Setup step ${step} of 3`}>
          {[1, 2, 3].map((number) => (
            <span key={number} className={number <= step ? "done" : ""} />
          ))}
          <small>0{step} / 03</small>
        </div>
      </header>
      <AnimatePresence mode="wait" initial={false}>
        {step === 1 && (
          <OnboardingStepContainer
            key="welcome"
            primaryLabel="Let’s find your rhythm"
            onPrimary={() => setStep(2)}
          >
            <div className="welcome-grid">
              <div>
                <span className="app-eyebrow">A SMALL HABIT FOR SCREEN-FILLED DAYS</span>
                <h1>
                  Big ideas.
                  <br />
                  <em>Fresh eyes.</em>
                </h1>
                <p className="app-description">
                  You do your thing. Kedip remembers to give your eyes a little room to breathe.
                </p>
                <div className="welcome-rule">
                  {[
                    ["20", "minutes"],
                    ["20", "feet away"],
                    ["20", "seconds"],
                  ].map(([number, unit]) => (
                    <span key={unit}>
                      <strong>{number}</strong>
                      <small>{unit}</small>
                    </span>
                  ))}
                </div>
              </div>
              <div className="welcome-garden">
                <span className="welcome-sun" />
                <EyeFriend />
                <span className="welcome-caption">
                  your new little
                  <br />
                  look-away buddy.
                </span>
                <span className="welcome-flower">✳</span>
              </div>
            </div>
          </OnboardingStepContainer>
        )}
        {step === 2 && (
          <OnboardingStepContainer
            key="rhythm"
            onBack={() => setStep(1)}
            primaryLabel="That’s my rhythm"
            onPrimary={() => setStep(3)}
            info={
              <>
                {workMinutes} min focus · {breakLabel} rest
              </>
            }
          >
            <span className="app-eyebrow">MAKE A LITTLE ROOM</span>
            <h2>
              Your day. <em>Your rhythm.</em>
            </h2>
            <p className="app-description">Pick what feels good. You can change it any time.</p>
            <div className="onboarding-options">
              <fieldset>
                <legend>
                  Time to focus <span>minutes</span>
                </legend>
                <div>
                  {WORK_OPTIONS.map((value) => (
                    <button
                      key={value}
                      aria-pressed={workMinutes === value}
                      onClick={() => setWorkMinutes(value)}
                    >
                      {value}
                      <small> min</small>
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>
                  Room to breathe <span>seconds / minutes</span>
                </legend>
                <div>
                  {BREAK_OPTIONS.map((value) => (
                    <button
                      key={value}
                      aria-pressed={breakSeconds === value}
                      onClick={() => setBreakSeconds(value)}
                    >
                      {value < 60 ? value : value / 60}
                      <small>{value < 60 ? " sec" : " min"}</small>
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
            <p className="onboarding-tip">
              <Leaf size={14} /> Not sure? 20 minutes of work, 20 seconds of rest is a lovely start.
            </p>
          </OnboardingStepContainer>
        )}
        {step === 3 && (
          <OnboardingStepContainer
            key="demo"
            onBack={() => setStep(2)}
            primaryLabel={loading ? "Getting ready…" : "Show me a little break"}
            primaryDisabled={loading}
            onPrimary={() => void handleComplete()}
          >
            <span className="app-eyebrow">ONE LITTLE WALK-THROUGH</span>
            <h2>
              Less fuss. <em>More fresh.</em>
            </h2>
            <p className="app-description">
              Let’s try it. A reminder will appear in about 10 seconds.
            </p>
            <div className="demo-steps">
              {[
                {
                  icon: Bell,
                  title: "A friendly heads-up.",
                  copy: "Break now, snooze, or skip. You’re in charge.",
                },
                {
                  icon: Leaf,
                  title: "A little change of scenery.",
                  copy: "Look 20 feet away while your screen takes a breather.",
                },
                {
                  icon: Sparkles,
                  title: "And back to the good stuff.",
                  copy: "The demo ends. Your own rhythm starts.",
                },
              ].map(({ icon: Icon, title, copy }) => (
                <div key={title}>
                  <span>
                    <Icon size={16} />
                  </span>
                  <div>
                    <strong>{title}</strong>
                    <p>{copy}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="onboarding-shortcuts">
              <span>When the reminder is focused</span>
              <span>
                <Kbd>Space</Kbd> break <Kbd>S</Kbd> snooze <Kbd>Esc</Kbd> skip
              </span>
            </div>
            {failed && (
              <p role="alert" className="app-error">
                Couldn’t save your schedule. Try again.
              </p>
            )}
          </OnboardingStepContainer>
        )}
      </AnimatePresence>
    </div>
  );
}
