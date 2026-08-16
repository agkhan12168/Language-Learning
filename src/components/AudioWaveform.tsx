import React from "react";
import { motion } from "motion/react";

interface AudioWaveformProps {
  isActive: boolean;
  color?: string;
  barsCount?: number;
  label?: string;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({
  isActive,
  color = "bg-amber-500",
  barsCount = 16,
  label,
}) => {
  const bars = Array.from({ length: barsCount });

  return (
    <div className="flex flex-col items-center justify-center gap-1.5 py-1">
      <div className="flex items-center gap-1 h-8">
        {bars.map((_, i) => {
          const height = isActive
            ? [
                "15%",
                "80%",
                "40%",
                "95%",
                "60%",
                "100%",
                "30%",
                "85%",
                "50%",
                "90%",
                "20%",
                "75%",
                "45%",
                "100%",
                "35%",
                "70%",
              ][i % 16]
            : "15%";

          return (
            <motion.div
              key={i}
              className={`w-1 rounded-full ${color}`}
              animate={{
                height: isActive ? ["20%", "90%", "30%", "100%", "20%"] : "20%",
                opacity: isActive ? [0.6, 1, 0.7, 1, 0.6] : 0.35,
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: (i * 0.05) % 0.4,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>
      {label && <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</span>}
    </div>
  );
};
