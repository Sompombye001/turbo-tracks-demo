"use client";

import { useEffect, useState } from "react";

export default function LapTimer() {

  const [time,setTime] = useState(0);


  useEffect(()=>{

    const interval = setInterval(()=>{

      setTime(prev => prev + 10);

    },10);


    return ()=>clearInterval(interval);

  },[]);



  const seconds = Math.floor(time / 1000);

  const milliseconds = Math.floor(
    (time % 1000) / 10
  );


  return (

    <div className="font-display text-4xl tracking-tight">

      00:
      {seconds
        .toString()
        .padStart(2,"0")
      }.
      {milliseconds
        .toString()
        .padStart(2,"0")
      }

    </div>

  );
}