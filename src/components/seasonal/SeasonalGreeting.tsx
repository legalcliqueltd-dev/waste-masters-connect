import { CSSProperties, ReactNode } from "react";
import { Leaf, Recycle, Truck } from "lucide-react";
import Reveal from "@/components/Reveal";
import { useNow, useSeason } from "@/hooks/use-season";
import { greetingYear } from "@/lib/season";
import { GiftBow, SantaHat, Sparkle, Swoosh } from "./Ornaments";

import christmasTruck from "@/assets/christmas-truck.jpg";
import fleet0086 from "@/assets/fleet-0086.jpg";

const XMAS_RED = "#D1202A";
const GOLD = "#E8B54A";

/* The artwork fades out on its right and bottom edges so it sits in the
   section rather than on it. */
const fadeMask: CSSProperties = {
  maskImage:
    "linear-gradient(to right, transparent 0, #000 5%, #000 70%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 6%, #000 82%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0, #000 5%, #000 70%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 6%, #000 82%, transparent 100%)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
};

const services = [
  { icon: Truck, lines: ["Waste Collection", "& Haulage"] },
  { icon: Recycle, lines: ["Waste Recycling", "& Resource Recovery"] },
  { icon: Leaf, lines: ["Environmental", "Support Services"] },
];

/** The three-service band along the foot of the greeting, under a wave. */
const ServiceBand = ({ tone }: { tone: "christmas" | "newyear" }) => {
  const xmas = tone === "christmas";
  return (
    <div className="relative">
      {xmas && (
        <GiftBow className="pointer-events-none absolute -top-8 right-1 z-10 w-[4.75rem] drop-shadow-[0_6px_10px_rgba(0,40,10,0.35)] sm:-top-12 sm:right-[2%] sm:w-[7.5rem] lg:-top-16 lg:right-[4%] lg:w-[9.5rem]" />
      )}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="-mb-px block h-10 w-full sm:h-14"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0 70 C300 20 620 95 960 55 C1180 30 1340 18 1440 26 L1440 90 L0 90 Z"
          fill={xmas ? "hsl(131 56% 44%)" : GOLD}
          opacity={xmas ? 0.45 : 0.55}
        />
        <path
          d="M0 80 C320 35 640 100 980 64 C1200 42 1350 34 1440 40 L1440 90 L0 90 Z"
          fill={xmas ? "hsl(133 62% 26%)" : "hsl(209 74% 10%)"}
        />
      </svg>
      <div className={xmas ? "bg-[hsl(133_62%_26%)]" : "bg-[hsl(209_74%_10%)]"}>
        <ul className="container mx-auto grid w-fit gap-4 py-6 sm:w-full sm:grid-cols-3 sm:gap-0 sm:py-7">
          {services.map(({ icon: Icon, lines }, i) => (
            <li
              key={lines[0]}
              className={`flex items-center gap-3.5 text-white sm:justify-center ${
                i > 0 ? "sm:border-l sm:border-white/25" : ""
              }`}
            >
              <Icon className="h-7 w-7 flex-none" style={{ color: xmas ? "#fff" : GOLD }} aria-hidden="true" />
              <span className="font-display text-[0.9375rem] font-semibold leading-snug">
                {lines[0]}
                <br />
                {lines[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Divider = ({ children, tone }: { children: ReactNode; tone: "christmas" | "newyear" }) => (
  <div className="my-5 flex items-center justify-center gap-4" aria-hidden="true">
    <span className={`h-px w-20 ${tone === "christmas" ? "bg-primary/60" : "bg-[#E8B54A]/60"}`} />
    {children}
    <span className={`h-px w-20 ${tone === "christmas" ? "bg-primary/60" : "bg-[#E8B54A]/60"}`} />
  </div>
);

const Signature = ({ onDark }: { onDark?: boolean }) => (
  <footer className="mt-8">
    <p className={`font-display text-[1.375rem] font-bold tracking-tight ${onDark ? "text-white" : "text-brand-navy"}`}>
      Dr. Ian Abraham Gobo
    </p>
    <p
      className="mx-auto mt-1.5 inline-block border-b pb-2 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.32em]"
      style={{ color: onDark ? GOLD : "hsl(var(--green-ink))", borderColor: onDark ? `${GOLD}66` : "hsl(var(--green) / 0.5)" }}
    >
      Managing Director
    </p>
  </footer>
);

/* ═══ Christmas: the client's design, rebuilt as a live, responsive section ═══ */
const ChristmasGreeting = () => (
  <section
    className="relative overflow-hidden bg-[linear-gradient(180deg,#DCECF9_0%,#EEF5FB_38%,#F8FBFD_70%,#ffffff_100%)]"
    aria-labelledby="season-heading"
  >
    <div className="container relative mx-auto grid items-center gap-8 pb-4 pt-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-4 lg:pb-2 lg:pt-14">
      <Reveal animation="scale-in" className="order-2 lg:order-1">
        <img
          src={christmasTruck}
          alt="A Waste Masters compactor truck beside a decorated Christmas tree and wrapped gifts"
          width={880}
          height={630}
          loading="lazy"
          decoding="async"
          className="mx-auto h-auto w-full max-w-[44rem]"
          style={fadeMask}
        />
      </Reveal>

      <article className="order-1 mx-auto max-w-[36rem] text-center lg:order-2">
        <Reveal>
          <h2 id="season-heading" className="mx-auto inline-block leading-none">
            <span
              className="block pl-[14%] font-display font-extrabold text-primary"
              style={{ fontSize: "clamp(2.4rem, 1.7rem + 2.6vw, 3.9rem)", letterSpacing: "-0.02em", lineHeight: 0.95 }}
            >
              Merry
            </span>
            <span
              className="relative -mt-1 inline-block pr-[0.12em] font-script font-normal"
              style={{ color: XMAS_RED, fontSize: "clamp(3.6rem, 2.4rem + 4.6vw, 6.4rem)", letterSpacing: 0, lineHeight: 1.05 }}
            >
              Christmas
              {/* Perched on the final "s", as in the artwork. */}
              <SantaHat className="absolute -right-[0.42em] top-[-0.16em] w-[0.86em] rotate-[18deg] drop-shadow-sm" />
            </span>
            <Swoosh className="mx-auto -mt-1 block w-[62%] text-primary" />
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <h3 className="mt-6 text-primary" style={{ fontSize: "clamp(1.3rem, 1.1rem + 0.8vw, 1.75rem)", fontWeight: 750 }}>
            To Our Valued Clients, Customers and&nbsp;Partners,
          </h3>

          <div className="mt-5 space-y-3.5 text-[1rem] leading-relaxed text-brand-navy">
            <p>
              At Waste Masters Limited, we sincerely appreciate your trust and support
              throughout the year, particularly the{" "}
              <strong className="font-semibold text-primary">Rivers State Waste Management Agency</strong>, for the
              rewarding partnership and continued collaboration in keeping Rivers State cleaner.
            </p>

            <Divider tone="christmas">
              <Recycle className="h-6 w-6 text-brand-green" />
            </Divider>

            <p>
              As we celebrate the birth of Christ, may His peace, joy and blessings be with you,
              your family and your organisation.
            </p>
            <p>
              We look forward to an even stronger and more fruitful partnership in the new year as
              we continue to deliver efficient and sustainable environmental solutions for our
              communities.
            </p>
          </div>

          <Signature />
        </Reveal>
      </article>
    </div>

    <ServiceBand tone="christmas" />
  </section>
);

/* ═══ New Year: same structure, navy and gold ═══ */
const NewYearGreeting = () => {
  const year = greetingYear(useNow());

  return (
    <section className="on-navy relative overflow-hidden bg-gradient-navy" aria-labelledby="season-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full opacity-20 blur-3xl"
        style={{ background: `radial-gradient(circle, ${GOLD} 0%, transparent 66%)` }}
      />
      <div className="container relative mx-auto grid items-center gap-8 pb-6 pt-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-6 lg:pt-14">
        <Reveal animation="scale-in" className="relative order-2 lg:order-1">
          <img
            src={fleet0086}
            alt="A Waste Masters DAF CF rear-loader compactor truck on site in Lagos"
            loading="lazy"
            decoding="async"
            className="mx-auto aspect-[4/3] w-full max-w-[44rem] rounded-lg object-cover"
            style={fadeMask}
          />
          <Sparkle className="absolute left-[8%] top-[10%] w-7 text-[#F5D27A]" />
          <Sparkle className="absolute left-[18%] top-[4%] w-3.5 text-[#F5D27A]/80" />
          <Sparkle className="absolute right-[24%] top-[14%] w-5 text-[#F5D27A]/90" />
        </Reveal>

        <article className="order-1 mx-auto max-w-[36rem] text-center lg:order-2">
          <Reveal>
            <h2 id="season-heading" className="mx-auto leading-none text-white">
              <span
                className="block font-display font-extrabold text-white"
                style={{ fontSize: "clamp(2.4rem, 1.7rem + 2.6vw, 3.9rem)", letterSpacing: "-0.02em", lineHeight: 0.95 }}
              >
                Happy
              </span>
              <span
                className="block font-script font-normal"
                style={{ color: GOLD, fontSize: "clamp(3.4rem, 2.3rem + 4.4vw, 6rem)", letterSpacing: 0, lineHeight: 1.1 }}
              >
                New Year
              </span>
              <span
                className="mt-1 block font-display font-extrabold tabular-nums"
                style={{
                  fontSize: "clamp(2.8rem, 2rem + 3.4vw, 4.8rem)",
                  letterSpacing: "0.04em",
                  lineHeight: 1,
                  color: "transparent",
                  WebkitTextStroke: `2px ${GOLD}`,
                }}
              >
                {year}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="mt-7 text-white" style={{ fontSize: "clamp(1.3rem, 1.1rem + 0.8vw, 1.75rem)", fontWeight: 750 }}>
              To Our Valued Clients, Customers and&nbsp;Partners,
            </h3>

            <div className="mt-5 space-y-3.5 text-[0.9875rem] leading-relaxed text-white/80">
              <p>
                Thank you for standing with Waste Masters Limited through {year - 1}, and to the{" "}
                <strong className="font-semibold" style={{ color: GOLD }}>
                  Rivers State Waste Management Agency
                </strong>{" "}
                for a partnership that kept Rivers State cleaner all year.
              </p>

              <Divider tone="newyear">
                <Sparkle className="h-5 w-5 text-[#E8B54A]" />
              </Divider>

              <p>
                As {year} begins, may the new year bring good health, peace and prosperity to you,
                your family and your organisation.
              </p>
              <p>
                We step into the year ready to serve you better, with efficient and sustainable
                environmental solutions for every community we work in.
              </p>
            </div>

            <Signature onDark />
          </Reveal>
        </article>
      </div>

      <ServiceBand tone="newyear" />
    </section>
  );
};

/** Renders the greeting for the current season, or nothing. */
const SeasonalGreeting = () => {
  const season = useSeason();
  if (season === "christmas") return <ChristmasGreeting />;
  if (season === "newyear") return <NewYearGreeting />;
  return null;
};

export default SeasonalGreeting;
