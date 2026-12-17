"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect,useRef,useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
export function Parallax({children,className,amount=14}:{children:React.ReactNode;className?:string;amount?:number}){
 const ref=useRef<HTMLDivElement>(null); const reduced=usePrefersReducedMotion(); const [desktop,setDesktop]=useState(false);
 useEffect(()=>{const mq=window.matchMedia("(min-width: 768px)");const f=()=>setDesktop(mq.matches);f();mq.addEventListener("change",f);return()=>mq.removeEventListener("change",f);},[]);
 const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});
 const y=useTransform(scrollYProgress,[0,1],[-amount,amount]);
 if(reduced||!desktop) return <div ref={ref} className={className}>{children}</div>;
 return <motion.div ref={ref} className={className} style={{y,willChange:"transform"}}>{children}</motion.div>;
}
