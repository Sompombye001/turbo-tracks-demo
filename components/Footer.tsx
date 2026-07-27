"use client";

import {
  MapPin,
  Phone,
} from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";
import Image from "next/image";
import { motion } from "framer-motion";
import { JSX } from "react";

function Instagram(props: JSX.IntrinsicElements["svg"]) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.5" cy="6.5" r="1.5" />
    </svg>
  );
}

export default function Footer(){

return(

<footer
className="
relative
overflow-hidden
bg-[#0d0d0e]
text-white
pt-24
pb-10
"
>


{/* RED GLOW */}

<div
className="
absolute
right-[-200px]
top-[-150px]
w-[600px]
h-[600px]
rounded-full
blur-[150px]
opacity-20
"
style={{
background:
"radial-gradient(circle,#e10600,transparent)"
}}
/>



<div className="
relative
max-w-container
mx-auto
px-6
lg:px-14
">



{/* TOP BRAND */}


<div className="
flex
flex-col
lg:flex-row
justify-between
gap-10
mb-20
">


<div>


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






<p className="
mt-6
max-w-[400px]
text-white/50
leading-8
">

The Gambia&apos;s first go-kart racing experience.
Born to race. No limits. Just speed.

</p>



<div className="
mt-8
flex
gap-4
">


<a
href="#pricing"
className="
rounded-full
bg-red
px-8
py-4
font-btn
font-bold
text-sm
hover:-translate-y-1
transition
"
>

Book Your Race

</a>


</div>


</div>





<div className="
grid
grid-cols-2
gap-12
">


<FooterColumn
title="Explore"
items={[
["About","#about"],
["Track","#track"],
["Pricing","#pricing"],
["Leaderboard","#leaderboard"],
]}
/>


<FooterColumn
title="Visit"
items={[
["Location","#contact"],
["Contact","#contact"],
]}
/>


</div>


</div>





{/* CONTACT BAR */}


<div
className="
grid
md:grid-cols-2
gap-6
border-y
border-white/10
py-8
"
>


<div className="flex gap-4 items-center">

<div className="
w-12
h-12
rounded-xl
bg-white/10
flex
items-center
justify-center
text-red
">

<MapPin size={22}/>

</div>


<div>

<p className="text-sm text-white/40">
Location
</p>

<p className="font-btn font-semibold">
GCCI Trade Fair Grounds, Brusubi
</p>

</div>

</div>





<div className="flex gap-4 items-center">

<div className="
w-12
h-12
rounded-xl
bg-white/10
flex
items-center
justify-center
text-red
">

<Phone size={22}/>

</div>


<div>

<p className="text-sm text-white/40">
Bookings
</p>

<p className="font-btn font-semibold">
+220 670 9477
</p>

</div>

</div>



</div>





{/* BOTTOM */}


<div className="
flex
flex-col
sm:flex-row
justify-between
items-center
gap-6
pt-10
"
>


<p className="
text-white/40
text-sm
">

© 2026 Turbo Tracks. All rights reserved.

</p>



<div className="flex gap-3">

  <Social
    href="https://instagram.com/turbotracksofficial"
    label="Instagram"
    icon={<FaInstagram size={18} />}
  />

  <Social
    href="#footer"
    label="Facebook"
    icon={<FaFacebookF size={17} />}
  />

  <Social
    href="#footer"
    label="TikTok"
    icon={<FaTiktok size={17} />}
  />

</div>



</div>



</div>



</footer>

)

}





function FooterColumn({
title,
items
}:{
title:string;
items:[string,string][];
}){

return(

<div>

<h4 className="
font-btn
text-xs
tracking-[2px]
uppercase
font-bold
mb-5
text-white/60
">

{title}

</h4>


{
items.map(([name,link])=>(

<a
key={name}
href={link}
className="
block
text-white/60
text-sm
mb-3
hover:text-red
transition
"
>

{name}

</a>

))

}


</div>

)

}

function Social({
  icon,
  href,
  label,
}: {
  icon: React.ReactNode;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="
      group
      relative
      flex
      h-11
      w-11
      items-center
      justify-center
      rounded-full
      border
      border-white/10
      bg-white/5
      text-white/70
      backdrop-blur-xl
      transition-all
      duration-300
      hover:-translate-y-1
      hover:border-red
      hover:bg-red
      hover:text-white
      hover:shadow-[0_15px_35px_rgba(225,6,0,.45)]
      "
    >
      {icon}
    </a>
  );
}