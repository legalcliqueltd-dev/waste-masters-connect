import { Sparkles, TreePine } from "lucide-react";
import { useNow, useSeason } from "@/hooks/use-season";
import { greetingYear, nextNewYear, splitDuration } from "@/lib/season";

const pad = (n: number) => String(n).padStart(2, "0");

/** Live count to midnight in Lagos on 1 January. */
const Countdown = () => {
  const t = useNow();
  const { days, hours, minutes, seconds } = splitDuration(nextNewYear(t) - t);
  const year = greetingYear(t);

  const units = [
    { v: String(days), u: "d" },
    { v: pad(hours), u: "h" },
    { v: pad(minutes), u: "m" },
    { v: pad(seconds), u: "s" },
  ];

  return (
    <p className="flex flex-none items-center gap-2.5">
      <span role="timer" aria-label={`Countdown to ${year}`} className="flex items-baseline gap-1.5 tabular-nums">
        {units.map((x) => (
          <span key={x.u} className="flex items-baseline">
            <span className="rounded-[3px] bg-white/10 px-1.5 py-0.5 font-semibold text-white">{x.v}</span>
            <span className="ml-0.5 text-white/60">{x.u}</span>
          </span>
        ))}
      </span>
      <span className="text-white/80">to {year}</span>
    </p>
  );
};

/**
 * The strip above the top bar while a season is on. Shown at every screen
 * size, unlike the top bar, so phones get the greeting too.
 */
const SeasonBanner = () => {
  const season = useSeason();
  if (!season) return null;

  if (season === "christmas") {
    return (
      <div className="relative overflow-hidden bg-[linear-gradient(90deg,hsl(134_68%_19%),hsl(133_62%_26%)_55%,hsl(134_68%_19%))] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-[repeating-linear-gradient(90deg,#D1202A_0_14px,#fff_14px_28px)]"
        />
        <div className="container mx-auto flex min-h-10 flex-wrap items-center justify-center gap-x-6 gap-y-1 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] sm:justify-between">
          <p className="flex items-center gap-2">
            <TreePine className="h-3.5 w-3.5 flex-none text-[#ffd76a]" aria-hidden="true" />
            <span>
              Merry Christmas<span className="hidden sm:inline"> from all of us at Waste Masters</span>
            </span>
          </p>
          <Countdown />
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden border-b border-[#E8B54A]/25 bg-[linear-gradient(90deg,hsl(209_80%_7%),hsl(40_40%_14%)_50%,hsl(209_80%_7%))] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-[linear-gradient(90deg,transparent,#E8B54A,transparent)]"
      />
      <div className="container mx-auto flex min-h-10 flex-wrap items-center justify-center gap-x-6 gap-y-1 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] sm:justify-between">
        <p className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 flex-none text-[#E8B54A]" aria-hidden="true" />
          <NewYearLine />
        </p>
        <p className="hidden text-white/65 sm:block">Here&rsquo;s to a cleaner, healthier year</p>
      </div>
    </div>
  );
};

const NewYearLine = () => {
  const t = useNow();
  return (
    <span>
      Happy New Year {greetingYear(t)}
      <span className="hidden sm:inline"> from all of us at Waste Masters</span>
    </span>
  );
};

export default SeasonBanner;
