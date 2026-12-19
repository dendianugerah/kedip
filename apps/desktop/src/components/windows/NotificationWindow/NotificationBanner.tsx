import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EyeMark } from "@/components/Brand";
import { formatTime } from "@/lib/format";
interface Props {
  timeRemaining: number;
  busy: boolean;
  onStartNow: () => void;
  onSnooze: (minutes: number) => void;
  onSkip: () => void;
}
export function NotificationBanner({ timeRemaining, busy, onStartNow, onSnooze, onSkip }: Props) {
  return (
    <motion.div
      className="notification-banner"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
    >
      <header>
        <EyeMark />
        <span>Kedip · A gentle reminder</span>
        <time className={timeRemaining <= 10_000 ? "urgent" : ""}>{formatTime(timeRemaining)}</time>
      </header>
      <h1>A moment to look away.</h1>
      <p>Finish your thought. Your break is coming up.</p>
      <div className="notification-actions">
        <button disabled={busy} onClick={onStartNow}>
          Break now <ArrowUpRight size={12} />
        </button>
        <button disabled={busy} onClick={() => onSnooze(5)}>
          Snooze 5 min
        </button>
        <button disabled={busy} onClick={onSkip}>
          Skip
        </button>
      </div>
    </motion.div>
  );
}
