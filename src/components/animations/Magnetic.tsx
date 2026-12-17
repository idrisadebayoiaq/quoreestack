"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion, useIsFinePointer } from "@/hooks/use-motion";
export function Magnetic({children,className}:{children:React.ReactNode;className?:string}){
 const reduced=usePrefersReducedMotion(); const fine=useIsFinePointer();
 const x=useMotionValue(0), y=useMotionValue(0);
 const sx=useSpring(x,{stiffness:260,damping:22,mass:.4}), sy=useSpring(y,{stiffness:260,damping:22,mass:.4});
 if(reduced||!fine) return <span className={className}>{children}</span>;
 return <motion.span className={className} style={{x:sx,y:sy,display:"inline-flex"}}
  onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.14);y.set((e.clientY-r.top-r.height/2)*.22);}}
  onPointerLeave={()=>{x.set(0);y.set(0);}} whileTap={{scale:.98}}>{children}</motion.span>;
}
