import React from 'react'
import { motion } from "motion/react"

const Marquee = () => {
  return (
    <div data-scroll data-scroll-speed=".1"  data-scroll-section className='w-full py-20 rounded-tl-4xl rounded-tr-4xl bg-[#004D43] '>
      <div className='text border-t-1 border-b-1 border-[#3E7870] flex overflow-hidden whitespace-nowrap'>
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear", repeat: Infinity, duration:8}} className='text-[25vw] font-semibold leading-none font-["Founders_Grotesk_X"] pt-10 -mb-[7.3vw] uppercase' >WE are Ochi&nbsp;</motion.h1>
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear", repeat: Infinity, duration:8}} className='text-[25vw] font-semibold leading-none font-["Founders_Grotesk_X"] pt-10 -mb-[7.3vw] uppercase' >WE are Ochi&nbsp;</motion.h1>
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear", repeat: Infinity, duration:8}} className='text-[25vw] font-semibold leading-none font-["Founders_Grotesk_X"] pt-10 -mb-[7.3vw]  uppercase' >WE are Ochi</motion.h1>
      </div>
    </div>
  )
}

export default Marquee
