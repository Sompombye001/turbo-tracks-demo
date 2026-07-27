"use client";

import LapTimer from "./LapTimer";


export default function TrackHUD(){


return (

<div
className="
absolute
top-5
left-5
bg-black/80
backdrop-blur-xl
border
border-white/10
text-white
rounded-3xl
px-6
py-5
w-[230px]
shadow-2xl
"
>


<div className="
flex
items-center
gap-2
text-[10px]
uppercase
tracking-[3px]
text-white/60
"
>

<span className="
w-2
h-2
rounded-full
bg-red
animate-pulse
"/>

Live Session

</div>



<div className="
mt-5
text-xs
uppercase
tracking-widest
text-white/50
">

Lap Time

</div>


<LapTimer />



<div className="
mt-5
space-y-3
text-sm
">


<div className="flex justify-between">

<span className="text-white/50">
Lap
</span>

<span>
01
</span>

</div>



<div className="flex justify-between">

<span className="text-white/50">
Status
</span>

<span className="text-green-400">
GREEN FLAG
</span>

</div>



<div className="flex justify-between">

<span className="text-white/50">
Surface
</span>

<span>
Dry
</span>

</div>


</div>


</div>

)

}