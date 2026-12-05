"use client";

import { useId, useState } from "react";
import { m } from "framer-motion";

const STROKES: { d: string; width: number; delay: number; duration: number }[] = [
  // 1. Capital A top-left hairline + diagonal down + bottom-left loop
  {
    d: "M 155 98 Q 225 42 322 16 L 220 128 Q 110 212 55 232 Q 65 185 135 152 L 195 148",
    width: 48,
    delay: 0.0,
    duration: 0.55,
  },
  // 2. Capital A heavy downstroke
  {
    d: "M 322 16 L 262 105 L 232 186 L 268 175",
    width: 66,
    delay: 0.35,
    duration: 0.35,
  },
  // 3. Capital A sweeping left-to-right crossbar
  {
    d: "M 22 195 Q 45 145 125 118 Q 210 134 268 142",
    width: 54,
    delay: 0.62,
    duration: 0.38,
  },
  // 4. Cursive body: b h i n a y
  {
    d: "M 250 175 L 305 108 L 350 58 L 298 128 L 288 175 L 326 156 L 370 105 L 418 48 L 355 155 L 412 132 L 446 158 L 478 125 L 506 152 L 534 120 L 558 148 L 594 105",
    width: 72,
    delay: 0.92,
    duration: 0.72,
  },
  // 5. y descender loop + right sweeping arc
  {
    d: "M 596 105 L 542 200 Q 472 265 425 274 Q 432 236 510 192 Q 618 148 662 102 Q 620 74 555 76 L 492 95",
    width: 52,
    delay: 1.56,
    duration: 0.52,
  },
  // 6. Sparkle star over 'i'
  {
    d: "M 442 58 L 442 114",
    width: 64,
    delay: 1.92,
    duration: 0.22,
  },
  // 7. Calligraphic underline swash
  {
    d: "M 156 276 Q 265 224 380 196 L 492 198",
    width: 42,
    delay: 2.02,
    duration: 0.44,
  },
];

const PEN_EASE = [0.37, 0, 0.63, 1] as const;

export interface AppleSignatureProps {
  src?: string;
  show: boolean;
  settled?: boolean;
  className?: string;
}

export function AppleSignature({
  src = "/signature-abhinay.png",
  show,
  settled = false,
  className = "",
}: AppleSignatureProps) {
  const maskId = `nb-sig-${useId().replace(/[^\w-]/g, "")}`;
  const [replayKey, setReplayKey] = useState(0);
  const skipAnim = settled && replayKey === 0;

  return (
    <button
      type="button"
      onClick={() => setReplayKey((k) => k + 1)}
      data-cursor="cta"
      aria-label="Replay signature animation"
      className={`block size-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-1 focus-visible:outline-[#1f1b16] ${className}`}
    >
      <svg
        key={replayKey}
        viewBox="0 0 676 291"
        className="block size-full overflow-visible"
        aria-hidden
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="676" height="291">
            <rect x="0" y="0" width="676" height="291" fill="black" />
            {STROKES.map((s, idx) => (
              <m.path
                key={idx}
                d={s.d}
                fill="none"
                stroke="white"
                strokeWidth={s.width}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={skipAnim ? { pathLength: 1 } : { pathLength: 0 }}
                animate={show ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{
                  delay: skipAnim ? 0 : s.delay,
                  duration: skipAnim ? 0 : s.duration,
                  ease: PEN_EASE,
                }}
              />
            ))}
          </mask>
        </defs>

        <image
          href={src}
          x="0"
          y="0"
          width="676"
          height="291"
          preserveAspectRatio="xMidYMid meet"
          mask={`url(#${maskId})`}
        />
      </svg>
    </button>
  );
}

export default AppleSignature;
