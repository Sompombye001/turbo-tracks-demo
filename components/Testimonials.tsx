import Image from "next/image";
import Reveal from "./Reveal";

const TESTIMONIALS = [
  {
    quote:
      "Best go-kart track I've ever raced on in The Gambia. The staff, the safety, the speed — everything felt world-class.",
    name: "Lamin Jatta",
    role: "Weekend Racer",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces",
  },
  {
    quote:
      "My whole team came for a corporate race day and it was the highlight of our year. Booking again for sure.",
    name: "Fatou Ceesay",
    role: "Team Lead, EboSites",
    avatar:
      "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?w=100&h=100&fit=crop&crop=faces",
  },
  {
    quote:
      "38 seconds is still my personal best. This place turned my Saturday hobby into a full-blown obsession.",
    name: "Musa Bah",
    role: "Leaderboard #1",
    avatar:
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop&crop=faces",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-container mx-auto px-6 lg:px-14">
        <Reveal className="mb-12">
          <span className="block font-btn text-xs font-bold text-red tracking-[2px] uppercase mb-3.5">
            Testimonials
          </span>
          <h2 className="font-display text-[38px] sm:text-[48px] lg:text-[58px] max-w-[640px]">
            Drivers Keep
            <br />
            Coming Back.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <Reveal key={t.name}>
              <div className="border border-line rounded-xl2 p-8 bg-white h-full transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_26px_50px_-22px_rgba(0,0,0,0.16)]">
                <div className="text-yellow text-[15px] tracking-[2px] mb-4">
                  ★★★★★
                </div>
                <p className="text-[15px] leading-7 mb-6">{t.quote}</p>
                <div className="flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={44}
                    height={44}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <div className="font-btn font-bold text-sm">{t.name}</div>
                    <div className="text-xs text-ink-soft">{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
