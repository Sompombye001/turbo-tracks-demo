"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import Counter from "./Counter";
import RacingLine from "./RacingLine";
import TrackHUD from "./TrackHUD";
import TrackMarkers  from "./TrackMarkers";

const STATS = [
  {
    value: "38.42",
    suffix: "s",
    label: "Fastest Lap",
  },
  {
    value: 1250,
    suffix: "+",
    label: "Drivers",
  },
  {
    value: 12,
    suffix: "",
    label: "Technical Turns",
  },
  {
    value: "OPEN",
    suffix: "",
    label: "Track Status",
  },
];

export default function TrackSection() {
  return (
    <section
      id="track"
      className="relative overflow-hidden py-36 bg-white"
    >
      {/* Background Glow */}

      <div
        className="absolute left-1/2 top-1/2 w-[900px] h-[900px] rounded-full -translate-x-1/2 -translate-y-1/2 blur-[140px] opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle,#ff2d20 0%,transparent 70%)",
        }}
      />

      {/* Grid */}

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(#000 1px, transparent 1px),
            linear-gradient(90deg,#000 1px,transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-container mx-auto px-6 lg:px-14">

        <div className="flex flex-col gap-16">

          {/* LEFT */}

          <Reveal>

            <div className="inline-flex items-center gap-3 mb-5">

              <div className="w-7 h-[2px] bg-red" />

              <span className="font-btn tracking-[2px] uppercase text-red text-xs font-semibold">

                The Track

              </span>

            </div>

            <h2 className="font-display leading-[0.9] text-[54px] sm:text-[72px] lg:text-[96px]">

              MASTER

              <br />

              EVERY

              <br />

              <span className="text-red">

                CORNER

              </span>

            </h2>

            <p className="mt-8 max-w-[520px] text-ink-soft leading-8 text-lg">

              Learn every bend before you arrive.
              Challenge your friends, improve your lap
              times and experience The Gambia&apos;s very
              first professional go-kart circuit.

            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <Magnetic>

                <a
                  href="#track"
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-red text-white font-btn text-sm font-semibold shadow-[0_18px_35px_-10px_rgba(225,6,0,.45)] hover:-translate-y-1 transition-all"
                >
                  Explore Track

                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>

                </a>

              </Magnetic>

              <Magnetic>

                <a
                  href="#pricing"
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-full border border-[#ddd] font-btn font-semibold hover:border-black transition-all"
                >
                  View Pricing
                </a>

              </Magnetic>

            </div>

          </Reveal>

          {/* RIGHT */}

          <Reveal className="relative">

            {/* Glow */}

            <div
              className="absolute -inset-10 rounded-full blur-[80px] opacity-50"
              style={{
                background:
                  "radial-gradient(circle,#ff4b3e 0%,transparent 70%)",
              }}
            />

            {/* IMAGE */}

<div
  className="
  relative
  w-full
  overflow-hidden
  rounded-[40px]
  shadow-[0_50px_120px_-40px_rgba(0,0,0,.35)]
  group
"
>
              <Image
  src="/images/track-map.webp.jpeg"
  alt="Turbo Tracks Circuit"
  width={1800}
  height={1000}
  className="
  w-full
  h-auto
  transition
  duration-700
  group-hover:scale-[1.02]
  "
/>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
  <StatCard value="38.42s" label="Fastest Lap" />
  <StatCard value="1,000+" label="Drivers" />
  <StatCard value="12" label="Technical Turns" />
  <StatCard value="OPEN" label="Track Status" />
</div>
              
                

              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

            </div>
           
            </Reveal>
          </div>
        </div>
      </section>
  );
}

function StatCard({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div
      className="
      rounded-3xl
      border
      border-black/5
      bg-white
      p-6
      shadow-[0_20px_40px_-20px_rgba(0,0,0,.15)]
      hover:-translate-y-1
      transition-all
      "
    >
      <div className="font-display text-4xl">
        {value}
      </div>

      <div className="mt-2 text-sm text-ink-soft">
        {label}
      </div>
    </div>
  );
}
function FloatStat({
  children,
  className=""
}:{
  children:React.ReactNode;
  className?:string;
}){

return (

<div

className={`
absolute
bg-white/80
backdrop-blur-xl
border
border-white
rounded-3xl
px-5
py-4
shadow-[0_25px_60px_-20px_rgba(0,0,0,.25)]
animate-floaty
${className}
`}

>

{children}

</div>

)

}