"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "./Magnetic";
import Image from "next/image";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
  { href: "#track", label: "Track" },
  { href: "#pricing", label: "Pricing" },
   { href: "#leaderboard", label: "Leaderboard" },
  { href: "#contact", label: "Contact" },
   
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = document.querySelectorAll("section[id]");
      let current = "home";

      sections.forEach((section) => {
        const el = section as HTMLElement;

        if (window.scrollY >= el.offsetTop - 250) {
          current = el.id;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed top-5 left-0 right-0 z-[1000]"
      >

        {/* Racing line */}
        <div className="absolute top-[-20px] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red to-transparent opacity-70" />


        <div
          className={`
          mx-auto w-[92%] max-w-[1400px]
          flex items-center justify-between
          px-6 lg:px-10
          rounded-full
          transition-all duration-500

          ${
            scrolled
              ? `
              bg-white/70
              backdrop-blur-2xl
              border border-white/40
              shadow-[0_20px_60px_rgba(0,0,0,0.12)]
              py-4
              `
              :
              `
              bg-transparent
              py-5
              `
          }
          `}
        >


         
         {/* LOGO */}

<motion.a
  href="#home"
  whileHover={{
    scale:1.05,
  }}
  className="flex items-center"
>

<Image
  src="/images/turbo-logo-white.png"
  alt="Turbo Tracks Logo"
  width={180}
  height={70}
  priority
  className="
  object-contain
  w-[140px]
  lg:w-[170px]
  h-auto
  "
/>

</motion.a>



          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-2">

            {NAV_LINKS.map((link) => {
              const isActive =
                active === link.href.replace("#", "");

              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="
                  relative
                  px-4
                  py-2
                  text-[13px]
                  uppercase
                  tracking-wider
                  font-semibold
                  "
                >

                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="
                      absolute
                      inset-0
                      rounded-full
                      bg-red
                      -z-10
                      "
                      transition={{
                        type:"spring",
                        stiffness:300,
                        damping:25
                      }}
                    />
                  )}


                  <span
                    className={`
                    transition-colors duration-300

                    ${
                      isActive
                      ?
                      "text-white"
                      :
                      "text-ink hover:text-red"
                    }
                    `}
                  >
                    {link.label}
                  </span>


                </a>
              );
            })}

          </nav>



         



          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="
            lg:hidden
            text-2xl
            "
          >
            {mobileOpen ? "✕" : "☰"}
          </button>


        </div>


      </motion.header>



      {/* MOBILE MENU */}

      <AnimatePresence>

      {mobileOpen && (

        <motion.div

          initial={{
            opacity:0,
            x:"100%"
          }}

          animate={{
            opacity:1,
            x:0
          }}

          exit={{
            opacity:0,
            x:"100%"
          }}

          transition={{
            duration:.5
          }}

          className="
          fixed
          inset-0
          z-[900]
          bg-black
          text-white
          flex
          flex-col
          items-center
          justify-center
          gap-8
          "
        >

          {NAV_LINKS.map((link,index)=>(

            <motion.a
              key={link.href}
              href={link.href}
              onClick={()=>setMobileOpen(false)}

              initial={{
                opacity:0,
                y:30
              }}

              animate={{
                opacity:1,
                y:0
              }}

              transition={{
                delay:index*.08
              }}

              className="
              text-3xl
              uppercase
              font-bold
              "
            >

              {link.label}

            </motion.a>

          ))}


        </motion.div>

      )}

      </AnimatePresence>

    </>
  );
}