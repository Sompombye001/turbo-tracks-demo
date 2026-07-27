"use client";

import { motion } from "framer-motion";
import { useState } from "react";


const MARKERS = [
  {
    id:1,
    name:"Turn 1",
    description:"First braking zone. Perfect place to challenge your opponent.",
    x:"28%",
    y:"20%"
  },
  {
    id:2,
    name:"Fast Corner",
    description:"High-speed section requiring confidence and control.",
    x:"65%",
    y:"22%"
  },
  {
    id:3,
    name:"Hairpin",
    description:"Technical corner where precision wins races.",
    x:"74%",
    y:"60%"
  },
  {
    id:4,
    name:"Final Turn",
    description:"Build speed for the longest straight.",
    x:"35%",
    y:"75%"
  }
];


export default function TrackMarkers(){

const [active,setActive] = useState<number | null>(null);


return (

<div className="absolute inset-0">


{
MARKERS.map(marker=>(

<div
key={marker.id}

className="absolute"

style={{
left:marker.x,
top:marker.y
}}

>


<motion.button

whileHover={{
scale:1.25
}}

onMouseEnter={()=>setActive(marker.id)}

onMouseLeave={()=>setActive(null)}

className="
relative
w-8
h-8
rounded-full
bg-red
text-white
font-bold
text-sm
shadow-[0_0_30px_rgba(225,6,0,.7)]
"

>

{marker.id}

</motion.button>



{
active === marker.id && (

<motion.div

initial={{
opacity:0,
y:10
}}

animate={{
opacity:1,
y:0
}}

className="
absolute
left-10
top-0
w-64
bg-black/90
text-white
rounded-2xl
p-4
backdrop-blur-xl
z-50
"

>

<h4 className="
font-display
text-xl
">

{marker.name}

</h4>


<p className="
text-xs
text-white/60
mt-2
leading-5
">

{marker.description}

</p>


</motion.div>

)

}


</div>

))

}


</div>

)

}