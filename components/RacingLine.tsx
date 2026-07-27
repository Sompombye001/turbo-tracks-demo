"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";


export default function RacingLine(){

const kartRef = useRef<HTMLDivElement>(null);
const lineRef = useRef<SVGPathElement>(null);


useEffect(()=>{

if(!kartRef.current || !lineRef.current) return;


const path = lineRef.current;


const length = path.getTotalLength();


gsap.set(path,{
strokeDasharray:length,
strokeDashoffset:length
});


const tl = gsap.timeline({
repeat:-1
});


tl.to(path,{
strokeDashoffset:0,
duration:8,
ease:"power2.inOut"
});


tl.to(kartRef.current,{
motionPath:{
path:path,
align:path,
autoRotate:true,
alignOrigin:[0.5,0.5]
},
duration:8,
ease:"power2.inOut"
},0);



},[]);


return(

<div className="
absolute
inset-0
pointer-events-none
">


<svg
viewBox="0 0 1000 800"
className="
absolute
inset-0
w-full
h-full
"
>


<path

ref={lineRef}

d="
M120 400
C200 180 400 120 600 180
C850 230 850 450 650 600
C430 760 160 650 120 400
"

fill="none"

stroke="#e10600"

strokeWidth="8"

strokeLinecap="round"

opacity="0.9"

/>


</svg>


<div
ref={kartRef}
className="
absolute
text-3xl
"
>
🏎️
</div>


</div>

)

}