"use client";

import Reveal from "./Reveal";
import {
  Flag,
  ShieldCheck,
  Zap,
  Users,
  Gauge,
  Trophy,
} from "lucide-react";


const FEATURES = [
  {
    number:"01",
    title:"Professional Circuit",
    desc:"A purpose-built racing layout with challenging corners, straights and overtaking zones.",
    icon:Flag,
  },
  {
    number:"02",
    title:"Performance Karts",
    desc:"Responsive go-karts designed to deliver speed, control and pure racing excitement.",
    icon:Gauge,
  },
  {
    number:"03",
    title:"Safety First",
    desc:"Helmet equipment, safety briefings and trained marshals ensure every race is secure.",
    icon:ShieldCheck,
  },
  {
    number:"04",
    title:"For Everyone",
    desc:"Perfect for friends, families, tourists, birthdays and corporate experiences.",
    icon:Users,
  },
];


export default function Why(){

return (

<section
id="about"
className="relative overflow-hidden py-28 lg:py-36 bg-white"
>


{/* Background */}

<div
className="
absolute
right-[-200px]
top-[-200px]
w-[600px]
h-[600px]
rounded-full
blur-[130px]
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


<Reveal>


<span className="
inline-flex
items-center
gap-3
text-red
font-btn
font-bold
uppercase
tracking-[3px]
text-xs
">

<span className="w-8 h-[2px] bg-red"/>

About Turbo Tracks

</span>



<h2 className="
mt-6
font-display
text-[52px]
sm:text-[70px]
lg:text-[90px]
leading-[0.9]
">

THE GAMBIA&apos;S

<br/>

<span className="text-red">
FIRST GO-KART
</span>

<br/>

CIRCUIT

</h2>


<p className="
mt-8
max-w-[650px]
text-ink-soft
text-lg
leading-8
">

Turbo Tracks brings the thrill of motorsport to The Gambia.
Race against friends, chase your fastest lap and experience
high-speed entertainment in a safe professional environment.

</p>


</Reveal>



{/* CARDS */}


<Reveal className="mt-20">


<div className="
grid
md:grid-cols-2
xl:grid-cols-4
gap-6
">


{
FEATURES.map((item)=>{

const Icon=item.icon;


return(

<div
key={item.title}
className="
group
relative
overflow-hidden
rounded-[32px]
border
border-black/5
bg-white
p-8
transition-all
duration-500
hover:-translate-y-3
hover:shadow-[0_40px_80px_-30px_rgba(225,6,0,.25)]
"
>


<div className="
absolute
top-5
right-6
font-display
text-6xl
text-black/[0.04]
">

{item.number}

</div>



<div className="
w-16
h-16
rounded-2xl
bg-[#fff2f1]
flex
items-center
justify-center
text-red
mb-7
transition-all
duration-500
group-hover:scale-110
group-hover:rotate-6
">

<Icon size={32}/>

</div>



<h3 className="
font-btn
font-bold
text-xl
mb-3
">

{item.title}

</h3>



<p className="
text-sm
leading-7
text-ink-soft
">

{item.desc}

</p>


</div>

)

})

}


</div>


</Reveal>





{/* STATS */}


<Reveal className="mt-24">


<div
className="
rounded-[36px]
overflow-hidden
bg-[#101010]
grid
grid-cols-2
lg:grid-cols-4
"
>


<Stat value="38.42s" label="Fastest Lap"/>
<Stat value="1K+" label="Drivers"/>
<Stat value="100%" label="Adrenaline"/>
<Stat value="6" label="Days Open"/>


</div>


</Reveal>



</div>


</section>

)

}





function Stat({
value,
label
}:{
value:string;
label:string;
}){


return(

<div
className="
py-14
text-center
border-white/10
border-r
last:border-none
"
>


<div className="
font-display
text-white
text-5xl
">

{value}

</div>


<p className="
mt-3
uppercase
tracking-[3px]
text-xs
font-btn
text-white/50
">

{label}

</p>


</div>


)

}