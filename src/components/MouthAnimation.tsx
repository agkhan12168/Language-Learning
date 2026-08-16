import React from "react";
import { motion } from "motion/react";

interface MouthAnimationProps {
  shape: "open" | "round" | "smile" | "pucker" | "teeth";
  soundLetter?: string;
  isAnimating?: boolean;
}

export const MouthAnimation: React.FC<MouthAnimationProps> = ({
  shape,
  soundLetter = "A",
  isAnimating = false,
}) => {
  // SVG lip geometries based on shape
  const getLipPath = () => {
    switch (shape) {
      case "open": // Wide open (e.g. A, guttural ach-Laut)
        return {
          upper: "M 30 50 Q 60 25 90 50 Q 60 38 30 50",
          lower: "M 30 50 Q 60 78 90 50 Q 60 62 30 50",
          innerOpening: "M 38 48 Q 60 36 82 48 Q 60 66 38 48",
          tongueVisible: true,
          teethVisible: true,
        };
      case "round": // Rounded lips (e.g. O, Ö)
        return {
          upper: "M 38 50 Q 60 30 82 50 Q 60 38 38 50",
          lower: "M 38 50 Q 60 70 82 50 Q 60 60 38 50",
          innerOpening: "M 44 48 Q 60 38 76 48 Q 60 60 44 48",
          tongueVisible: true,
          teethVisible: false,
        };
      case "smile": // Wide horizontal smile (e.g. E, I, Ä, ich-Laut)
        return {
          upper: "M 20 50 Q 60 38 100 50 Q 60 45 20 50",
          lower: "M 20 50 Q 60 62 100 50 Q 60 55 20 50",
          innerOpening: "M 30 50 Q 60 44 90 50 Q 60 56 30 50",
          tongueVisible: true,
          teethVisible: true,
        };
      case "pucker": // Tight whistle / pucker (e.g. U, Ü, SCH)
        return {
          upper: "M 45 50 Q 60 35 75 50 Q 60 40 45 50",
          lower: "M 45 50 Q 60 65 75 50 Q 60 58 45 50",
          innerOpening: "M 50 50 Q 60 44 70 50 Q 60 56 50 50",
          tongueVisible: false,
          teethVisible: false,
        };
      case "teeth": // Light dental / upper teeth on lower lip (e.g. F, V, W, S, Z)
      default:
        return {
          upper: "M 25 50 Q 60 36 95 50 Q 60 44 25 50",
          lower: "M 25 50 Q 60 64 95 50 Q 60 54 25 50",
          innerOpening: "M 32 49 Q 60 44 88 49 Q 60 54 32 49",
          tongueVisible: false,
          teethVisible: true,
        };
    }
  };

  const lipData = getLipPath();

  return (
    <div className="relative flex flex-col items-center justify-center p-3 rounded-2xl bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/20">
      <div className="relative w-36 h-28 flex items-center justify-center">
        <svg viewBox="0 0 120 100" className="w-full h-full drop-shadow-md">
          {/* Face contour hint */}
          <ellipse cx="60" cy="50" rx="52" ry="44" fill="#FEF3C7" className="dark:fill-slate-800" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.4" />
          
          {/* Oral Cavity Background */}
          <ellipse cx="60" cy="50" rx="28" ry="18" fill="#881337" />

          {/* Teeth (Upper & Lower) */}
          {lipData.teethVisible && (
            <>
              {/* Upper Teeth */}
              <rect x="42" y="44" width="36" height="5" rx="1.5" fill="#FFFFFF" opacity="0.95" />
              {/* Lower Teeth */}
              <rect x="44" y="52" width="32" height="4" rx="1.5" fill="#FFFFFF" opacity="0.9" />
            </>
          )}

          {/* Tongue Position */}
          {lipData.tongueVisible && (
            <motion.ellipse
              cx="60"
              cy="56"
              rx="18"
              ry="8"
              fill="#E11D48"
              animate={
                isAnimating
                  ? {
                      cy: [56, 52, 56],
                      ry: [8, 10, 8],
                    }
                  : { cy: 56, ry: 8 }
              }
              transition={{ duration: 0.6, repeat: isAnimating ? Infinity : 0 }}
            />
          )}

          {/* Mouth Opening (Hole) */}
          <motion.path
            d={lipData.innerOpening}
            fill="#4C0519"
            animate={
              isAnimating
                ? {
                    scale: [1, 1.08, 1],
                  }
                : { scale: 1 }
            }
            transition={{ duration: 0.5, repeat: isAnimating ? Infinity : 0 }}
          />

          {/* Upper Lip */}
          <motion.path
            d={lipData.upper}
            fill="#E11D48"
            stroke="#9F1239"
            strokeWidth="1.5"
            animate={
              isAnimating
                ? {
                    d: [lipData.upper],
                  }
                : {}
            }
          />

          {/* Lower Lip */}
          <motion.path
            d={lipData.lower}
            fill="#F43F5E"
            stroke="#9F1239"
            strokeWidth="1.5"
          />

          {/* Lip Highlights */}
          <ellipse cx="60" cy="59" rx="10" ry="2" fill="#FFFFFF" opacity="0.3" />
        </svg>

        {/* Floating Sound Badge */}
        <div className="absolute -top-1 -right-1 px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-black shadow-sm">
          {soundLetter}
        </div>
      </div>

      <div className="text-[11px] font-semibold tracking-wide uppercase text-amber-600 dark:text-amber-400 mt-1">
        Mouth Shape: {shape}
      </div>
    </div>
  );
};
