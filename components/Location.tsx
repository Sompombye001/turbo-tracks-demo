"use client";

import Reveal from "./Reveal";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";


export default function Location() {

return (

<section
id="contact"
className="
relative
overflow-hidden
py-28
lg:py-36
bg-[#fafafa]
"
>


<div
className="
absolute
right-[-150px]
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



<Reveal className="mb-14">


<span className="
inline-flex
items-center
gap-3
font-btn
text-xs
font-bold
uppercase
tracking-[3px]
text-red
">

<span className="w-8 h-[2px] bg-red"/>

Location & Booking

</span>



<h2 className="
mt-6
font-display
text-[55px]
sm:text-[75px]
lg:text-[90px]
leading-[0.9]
">

FIND THE

<br/>

<span className="text-red">
STARTING GRID
</span>


</h2>


<p className="
mt-7
max-w-[600px]
text-lg
leading-8
text-ink-soft
">

Located at GCCI Trade Fair Grounds near Brusubi Turntable,
Turbo Tracks is your destination for speed, competition and
unforgettable racing experiences.

</p>


</Reveal>





<Reveal>


<div className="
grid
lg:grid-cols-[1.2fr_.8fr]
rounded-[40px]
overflow-hidden
shadow-[0_50px_100px_-40px_rgba(0,0,0,.3)]
bg-white
">



{/* MAP */}

<div className="min-h-[500px]">

<iframe

src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2222.4379488835157!2d-16.727604632467298!3d13.409568006424545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sgm!4v1785083961960!5m2!1sen!2sgm"
loading="lazy"

allowFullScreen

className="
w-full
h-full
border-0
grayscale
contrast-110
"

title="Turbo Tracks Location"

/>

</div>






{/* INFO */}

<div
className="
bg-[#101010]
text-white
p-10
lg:p-14
flex
flex-col
justify-center
"
>



<div className="
inline-flex
w-fit
items-center
gap-2
rounded-full
bg-red/20
text-red
px-4
py-2
font-btn
text-xs
font-bold
uppercase
tracking-[2px]
mb-8
">

OPEN DAILY

</div>





<h3 className="
font-display
text-5xl
leading-none
mb-10
">

READY

TO

RACE?

</h3>






<ContactItem
Icon={MapPin}
title="Race Location"
text="GCCI Trade Fair Grounds, near Brusubi Turntable"
/>


<ContactItem
Icon={Phone}
title="Bookings"
text="+220 670 9477"
/>


<ContactItem
Icon={Clock}
title="Opening Hours"
text="TUESDAY - THURSDAY · 3PM - 10PM • FRIDAY · 3PM - 11PM • SATURDAY - SUNDAY · 1PM - 11PM"
/>




</div>


</div>


</Reveal>


</div>


</section>

)

}







function ContactItem({
Icon,
title,
text
}:{
Icon:any;
title:string;
text:string;
}){


return(

<div className="
flex
gap-4
mb-7
">


<div className="
h-11
w-11
rounded-xl
bg-white/10
flex
items-center
justify-center
text-red
">

<Icon size={22}/>

</div>



<div>

<h4 className="
font-btn
font-bold
text-sm
">

{title}

</h4>


<p className="
text-white/50
text-sm
mt-1
">

{text}

</p>


</div>


</div>

)

}