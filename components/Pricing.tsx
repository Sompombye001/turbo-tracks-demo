"use client";

import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { Clock, Flag, Trophy } from "lucide-react";


const PACKAGES = [
  {
    title:"Quick Race",
    time:"5 Minutes",
    price:"D600",
    laps:"Approx. 6 laps",
    desc:"Perfect for first-time racers looking for a quick adrenaline rush.",
    icon:Clock,
  },

  {
    title:"Turbo Challenge",
    time:"10 Minutes",
    price:"D1000",
    laps:"Approx. 12 laps",
    desc:"The ultimate session for drivers who want more speed and competition.",
    icon:Trophy,
    popular:true,
  },

  {
    title:"Race Champion",
    time:"20 Minutes",
    price:"D1800",
    laps:"Approx. 25 laps",
    desc:"Maximum track time for serious racers and groups.",
    icon:Flag,
  }

];



export default function Pricing(){

return(

<section
id="pricing"
className="relative overflow-hidden py-28 lg:py-36 bg-[#fafafa]"
>


<div
className="
absolute
left-[-200px]
top-20
w-[500px]
h-[500px]
rounded-full
blur-[120px]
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


<Reveal className="mb-16">


<span className="
inline-flex
items-center
gap-3
font-btn
text-xs
font-bold
tracking-[3px]
uppercase
text-red
">

<span className="w-8 h-[2px] bg-red"/>

Race Packages

</span>



<h2 className="
mt-6
font-display
text-[50px]
sm:text-[70px]
lg:text-[85px]
leading-[0.9]
">

CHOOSE YOUR

<br/>

<span className="text-red">
RACE SESSION
</span>


</h2>



<p className="
mt-7
max-w-[600px]
text-ink-soft
text-lg
leading-8
">

Select your racing experience and get ready to challenge
the track, beat your lap time and create unforgettable
memories.

</p>


</Reveal>




<div className="
grid
md:grid-cols-2
xl:grid-cols-3
gap-7
">


{
PACKAGES.map((item)=>{


const Icon=item.icon;


return(

<Reveal key={item.title}>


<div
className={`
relative
rounded-[36px]
p-9
overflow-hidden
transition-all
duration-500
hover:-translate-y-3

${
item.popular
?
"bg-[#101010] text-white shadow-[0_40px_90px_-30px_rgba(225,6,0,.4)]"
:
"bg-white border border-black/5 shadow-[0_20px_50px_-30px_rgba(0,0,0,.2)]"
}

`}
>



{
item.popular &&

<div
className="
absolute
top-6
right-6
bg-red
text-white
px-4
py-2
rounded-full
text-[10px]
font-btn
font-bold
uppercase
tracking-[2px]
"
>

Most Popular

</div>

}




<div
className={`
w-14
h-14
rounded-2xl
flex
items-center
justify-center
mb-8

${
item.popular
?
"bg-white/10 text-red"
:
"bg-[#fff1f0] text-red"
}

`}
>

<Icon size={28}/>

</div>





<div className="
font-btn
font-bold
text-sm
uppercase
tracking-[2px]
opacity-60
">

{item.time}

</div>




<div className="
font-display
text-[72px]
leading-none
mt-4
">

{item.price}

</div>




<div className="
mt-3
text-sm
opacity-60
">

{item.laps}

</div>




<p className="
mt-7
leading-7
opacity-70
">

{item.desc}

</p>




<Magnetic>

<a
href="#contact"
className={`
mt-9
flex
justify-center
items-center
w-full
rounded-full
py-4
font-btn
font-bold
text-sm
transition-all


${
item.popular
?
"bg-red text-white hover:shadow-[0_15px_40px_rgba(225,6,0,.5)]"
:
"bg-black text-white hover:bg-red"
}

`}
>

Book Race

</a>

</Magnetic>



</div>


</Reveal>


)

})

}


</div>


</div>

</section>

)

}