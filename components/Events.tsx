import Image from "next/image";
import Reveal from "./Reveal";

const EVENTS = [
  {
    title: "Weekend Race League",
    desc: "Open to everyone. Compete weekly and climb the leaderboard.",
    date: "24",
    month: "May",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=800&fit=crop",
  },
  {
    title: "Time Attack Challenge",
    desc: "One kart, one lap, one shot at glory. Beat the clock.",
    date: "07",
    month: "Jun",
    img: "https://images.unsplash.com/photo-1568234928966-359c35dd8327?w=600&h=800&fit=crop",
  },
  {
    title: "Corporate Race Day",
    desc: "Team-building on the track. Bring your company to the grid.",
    date: "19",
    month: "Jun",
    img: "https://images.unsplash.com/photo-1541348263662-e068662d82af?w=600&h=800&fit=crop",
  },
];

export default function Events() {
  return (
    <section id="events" className="py-24 lg:py-32 bg-[#FAFAFA]">
      <div className="max-w-container mx-auto px-6 lg:px-14">
        <Reveal className="mb-14">
          <span className="block font-btn text-xs font-bold text-red tracking-[2px] uppercase mb-3.5">
            Upcoming Events
          </span>
          <h2 className="font-display text-[38px] sm:text-[48px] lg:text-[58px] max-w-[640px]">
            Race Days Worth
            <br />
            Circling On Your Calendar.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {EVENTS.map((e) => (
            <Reveal key={e.title}>
              <div className="relative rounded-xl2 overflow-hidden h-[420px] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.25)] group">
                <Image
                  src={e.img}
                  alt={e.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute top-5 left-5 bg-white text-ink rounded-xl px-3 py-2 text-center min-w-[56px]">
                  <div className="font-display text-[22px] leading-none text-red">
                    {e.date}
                  </div>
                  <div className="text-[10px] font-bold tracking-wide uppercase">
                    {e.month}
                  </div>
                </div>
                <div
                  className="absolute inset-0 flex flex-col justify-end p-7 text-white"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.05) 60%)",
                  }}
                >
                  <h3 className="font-btn font-bold text-[21px] normal-case tracking-normal mb-2">
                    {e.title}
                  </h3>
                  <p className="text-[13.5px] text-[#ddd] mb-4 leading-relaxed">
                    {e.desc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-yellow font-btn font-bold text-[13px]">
                    Join Now →
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
