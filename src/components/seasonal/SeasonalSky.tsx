import { CSSProperties, useMemo } from "react";
import { useSeason } from "@/hooks/use-season";

/* A fixed seed, so the flakes land in the same places on every render and
   the server-free build stays deterministic. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const CONFETTI = ["#E8B54A", "#F5D27A", "#31AE48", "#0581E3", "#ffffff"];

/**
 * Light snowfall at Christmas, gold confetti for the New Year. Sits behind
 * the hero copy, ignores the pointer, and is skipped entirely for anyone who
 * has asked their device for reduced motion.
 */
const SeasonalSky = () => {
  const season = useSeason();

  const particles = useMemo(() => {
    const rand = seeded(season === "newyear" ? 2027 : 1225);
    const count = season === "newyear" ? 34 : 46;
    return Array.from({ length: count }, (_, i) => {
      const duration = season === "newyear" ? 7 + rand() * 6 : 10 + rand() * 10;
      return {
        id: i,
        left: `${rand() * 100}%`,
        size: season === "newyear" ? 5 + rand() * 5 : 2.5 + rand() * 4.5,
        opacity: 0.45 + rand() * 0.5,
        duration,
        delay: -rand() * duration,
        sway: 6 + rand() * 18,
        swayDuration: 3 + rand() * 3,
        spin: 2 + rand() * 3,
        color: CONFETTI[Math.floor(rand() * CONFETTI.length)],
      };
    });
  }, [season]);

  if (!season) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="season-fall absolute -top-6 block"
          style={{ left: p.left, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` } as CSSProperties}
        >
          <span
            className="season-sway block"
            style={{ "--sway": `${p.sway}px`, animationDuration: `${p.swayDuration}s` } as CSSProperties}
          >
            {season === "christmas" ? (
              <span
                className="block rounded-full bg-white"
                style={{ width: p.size, height: p.size, opacity: p.opacity, filter: p.size > 5 ? "blur(0.6px)" : undefined }}
              />
            ) : (
              <span
                className="season-spin block rounded-[1px]"
                style={{
                  width: p.size,
                  height: p.size * 0.45,
                  background: p.color,
                  opacity: p.opacity,
                  animationDuration: `${p.spin}s`,
                }}
              />
            )}
          </span>
        </span>
      ))}
    </div>
  );
};

export default SeasonalSky;
