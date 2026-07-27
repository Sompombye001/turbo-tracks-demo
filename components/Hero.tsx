"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import Reveal from "./Reveal";
import Counter from "./Counter";
import Magnetic from "./Magnetic";

const AVATARS = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?w=100&h=100&fit=crop&crop=faces",
];


const textReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeInOut",
    },
  },
};


export default function Hero(){

return(

<section
id="home"
className="
relative
min-h-screen
overflow-hidden
pt-[150px]
pb-20
flex
items-center
"
>


{/* Animated Background */}

<div className="
absolute
inset-0
bg-gradient-to-br
from-white
via-white
to-red-50
"
/>


<motion.div

animate={{
scale:[1,1.2,1],
opacity:[0.4,0.7,0.4]
}}

transition={{
duration:8,
repeat:Infinity
}}

className="
absolute
top-20
right-10
w-[500px]
h-[500px]
rounded-full
bg-red-200
blur-[120px]
"

/>


{/* Racing Lines */}

<motion.div

animate={{
x:["-20%","120%"]
}}

transition={{
duration:6,
repeat:Infinity,
ease:"linear"
}}

className="
absolute
top-[35%]
left-0
w-[500px]
h-[2px]
bg-gradient-to-r
from-transparent
via-red
to-transparent
opacity-40
"

/>



<div className="
relative
z-10
max-w-container
mx-auto
px-6
lg:px-14
w-full
">


<div className="
grid
lg:grid-cols-[1fr_1.05fr]
gap-14
items-center
">


{/* LEFT */}


<Reveal>


<motion.div
variants={textReveal}
initial="hidden"
animate="show"
className="
flex
items-center
gap-3
mb-5
font-btn
text-xs
font-semibold
tracking-[3px]
text-red
uppercase
"
>

<span className="
w-8
h-[2px]
bg-red
"
/>

The Gambia&apos;s First

</motion.div>



<motion.h1

variants={textReveal}
initial="hidden"
animate="show"

className="
font-display
text-[60px]
sm:text-[78px]
lg:text-[110px]
leading-[0.85]
tracking-tight
"

>

GO-KART

<br/>

<span className="text-red">
EXPERIENCE
</span>

</motion.h1>




<motion.h3

variants={textReveal}
initial="hidden"
animate="show"

className="
mt-6
font-btn
font-bold
text-lg
"

>

Born To Race.
No Limits.
Just Speed.

</motion.h3>



<motion.p

variants={textReveal}
initial="hidden"
animate="show"

className="
mt-5
max-w-[480px]
text-ink-soft
leading-7
"

>

Experience high-speed adrenaline, compete with friends,
chase your fastest lap and create unforgettable memories
at The Gambia&apos;s premier go-kart destination.

</motion.p>




<motion.div

variants={textReveal}
initial="hidden"
animate="show"

className="
flex
flex-wrap
gap-4
mt-9
"

>


<Magnetic>

<a
href="#pricing"

className="
px-7
py-4
rounded-full
bg-red
text-white
font-btn
font-semibold
text-sm
shadow-[0_20px_50px_rgba(225,6,0,.35)]
hover:-translate-y-1
transition
"

>

 Book Your Race →

</a>

</Magnetic>



<Magnetic>

<a
href="#track"

className="
px-7
py-4
rounded-full
border
border-neutral-300
font-btn
font-semibold
text-sm
hover:border-red
hover:text-red
transition
"

>

Explore Track

</a>

</Magnetic>


</motion.div>



</Reveal>




{/* RIGHT IMAGE */}


<motion.div

initial={{
opacity:0,
scale:.9,
x:50
}}

animate={{
opacity:1,
scale:1,
x:0
}}

transition={{
duration:1
}}

className="
relative
"


>


<div className="
absolute
inset-10
bg-red-200
blur-[100px]
rounded-full
"
/>


<div className="
relative
rounded-[32px]
overflow-hidden
shadow-[0_50px_100px_rgba(0,0,0,.25)]
">


<Image

src="/images/about-kart.webp.png"

alt="go kart"

width={1000}

height={1200}

priority

className="
h-[620px]
w-full
object-cover
"

/>


<div className="
absolute
inset-0
bg-gradient-to-t
from-black/40
transparent
"
/>


</div>




{/* HUD */}

<FloatCard className="top-[8%] -left-[8%]">

<Counter target={50}/>

<FloatLabel>
Visitors Today
</FloatLabel>

</FloatCard>



<FloatCard className="top-[35%] -right-[10%]">

38.42s

<FloatLabel>
Fastest Lap
</FloatLabel>

</FloatCard>




<FloatCard className="bottom-[10%] -left-[6%]">

100%

<FloatLabel>
Adrenaline
</FloatLabel>

</FloatCard>



</motion.div>


</div>

</div>


</section>

)

}



function FloatCard({
children,
className=""
}:{
children:React.ReactNode;
className?:string
}){


return(

<motion.div

animate={{
y:[0,-12,0]
}}

transition={{
duration:4,
repeat:Infinity
}}

className={`
hidden
md:block
absolute
bg-white/80
backdrop-blur-xl
border
border-white
rounded-2xl
px-5
py-4
shadow-xl
font-display
text-2xl
${className}
`}

>

{children}

</motion.div>

)

}



function FloatLabel({
children
}:{
children:React.ReactNode
}){

return(

<div className="
text-[10px]
uppercase
font-body
font-semibold
text-ink-soft
mt-1
">

{children}

</div>

)

}