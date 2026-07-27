import Image from "next/image";
import Reveal from "./Reveal";

const ITEMS = [
  {
    img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=700&h=900&fit=crop",
    tall: true,
    video: false,
  },
  {
    img: "https://images.unsplash.com/photo-1583121274602-3e2820219008?w=500&h=400&fit=crop",
    tall: false,
    video: false,
  },
  {
    img: "https://images.unsplash.com/photo-1547245324-d777c6f05e80?w=500&h=400&fit=crop",
    tall: false,
    video: true,
  },
  {
    img: "https://images.unsplash.com/photo-1596627116790-af6f46dddbef?w=500&h=400&fit=crop",
    tall: false,
    video: false,
  },
  {
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&h=400&fit=crop",
    tall: false,
    video: true,
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32 bg-[#FAFAFA]">
      <div className="max-w-container mx-auto px-6 lg:px-14">
        <Reveal className="mb-12">
          <span className="block font-btn text-xs font-bold text-red tracking-[2px] uppercase mb-3.5">
            Gallery
          </span>
          <h2 className="font-display text-[38px] sm:text-[48px] lg:text-[58px] max-w-[640px]">
            Moments From
            <br />
            The Grid.
          </h2>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] auto-rows-[180px] lg:grid-rows-[220px_220px] gap-5">
            {ITEMS.map((item, i) => (
              <div
                key={i}
                className={`relative rounded-[20px] overflow-hidden cursor-pointer group ${
                  item.tall ? "lg:row-span-2" : ""
                }`}
              >
                <Image
                  src={item.img}
                  alt="Turbo Tracks gallery"
                  fill
                  className="object-cover transition-transform duration-600 ease-out group-hover:scale-110"
                />
                {item.video && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 ml-0.5 fill-red">
                      <polygon points="6,4 20,12 6,20" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
