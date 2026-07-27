"use client";

import Reveal from "./Reveal";
import { Trophy, Clock, Medal } from "lucide-react";


const RACERS = [
  {
    position:"01",
    name:"Muhammed Kah",
    time:"38.42s",
    
  },
  {
    position:"02",
    name:"Musa Bah",
    time:"39.15s",
   
  },
  {
    position:"03",
    name:"Lamin Touray",
    time:"40.02s",
   
  },
  {
    position:"04",
    name:"Abdou Karim",
    time:"40.88s",
  },
   {
    position:"05",
    name:"Modou Sanyang",
    time:"41.06s",
  }
];



export default function Leaderboard(){

return (

<section
id="leaderboard"
className="
relative
overflow-hidden
py-28
lg:py-36
bg-[#0d0d0e]
text-white
"
>


<div
className="
absolute
right-[-150px]
top-0
w-[500px]
h-[500px]
rounded-full
blur-[120px]
opacity-30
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


<div className="flex items-center gap-3 text-red font-btn text-xs tracking-[3px] uppercase font-bold">

<Trophy size={18}/>

Leaderboard

</div>



<h2 className="
mt-6
font-display
text-[55px]
sm:text-[75px]
lg:text-[90px]
leading-[0.9]
">


TOP

<span className="text-red">
 RACERS
</span>


</h2>



<p className="
mt-7
max-w-[550px]
text-white/60
text-lg
leading-8
">

The fastest drivers at Turbo Tracks.
Set your record, climb the rankings and become a circuit legend.

</p>


</Reveal>





<Reveal className="mt-16">


<div
className="
rounded-[36px]
overflow-hidden
border
border-white/10
bg-white/[0.04]
backdrop-blur-xl
"
>


<div className="
grid
grid-cols-[70px_1fr_120px]
px-8
py-5
text-xs
uppercase
tracking-[2px]
text-white/40
font-btn
border-b
border-white/10
">





<span>
Driver
</span>


<span>
Lap Time
</span>


</div>




{
RACERS.map((r,index)=>(


<div
key={r.name}
className="
grid
grid-cols-[70px_1fr_120px]
items-center
px-8
py-7
border-b
border-white/10
transition-all
duration-300
hover:bg-white/[0.06]
"
>


<div className="font-display text-3xl">

{
index===0 ?
<Medal className="text-yellow-400"/>
:
r.position
}

</div>



<div>


<div className="
font-btn
font-bold
text-lg
">

{r.name}

</div>


<div className="
text-sm
text-white/50
mt-1
">



</div>


</div>




<div className="
flex
items-center
gap-2
font-display
text-3xl
">

<Clock size={20} className="text-red"/>

{r.time}

</div>


</div>


))

}



</div>


</Reveal>





<Reveal className="mt-12">


<div className="
flex
flex-col
md:flex-row
items-center
justify-between
gap-6
rounded-[32px]
bg-red
px-10
py-10
">


<div>

<h3 className="
font-display
text-4xl
">

CAN YOU BEAT THE TIME?

</h3>

<p className="
mt-2
text-white/80
">

Enter the track and chase the fastest lap.

</p>


</div>



<a
href="#pricing"
className="
rounded-full
bg-white
text-black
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


</Reveal>



</div>


</section>

)

}