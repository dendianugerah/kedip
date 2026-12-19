import { type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
export function OnboardingStepContainer({
  children,
  onBack,
  info,
  primaryLabel,
  onPrimary,
  primaryDisabled,
}: {
  children: ReactNode;
  onBack?: () => void;
  info?: ReactNode;
  primaryLabel: string;
  onPrimary: () => void;
  primaryDisabled?: boolean;
}) {
  return (
    <motion.div
      className="onboarding-step"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.18 }}
    >
      <div className="onboarding-body">{children}</div>
      <footer className="onboarding-footer">
        {onBack ? (
          <button className="app-text-button" onClick={onBack}>
            <ArrowLeft size={13} /> Back
          </button>
        ) : (
          <span className="app-footnote">FREE. OFFLINE. YOURS.</span>
        )}
        <span className="onboarding-info">{info}</span>
        <button className="app-primary" onClick={onPrimary} disabled={primaryDisabled}>
          {primaryLabel}
          <ArrowRight size={14} />
        </button>
      </footer>
    </motion.div>
  );
}
