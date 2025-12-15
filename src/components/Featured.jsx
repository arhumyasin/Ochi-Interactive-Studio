import { motion, useAnimation } from "motion/react";
import React, { useState } from "react";

const Featured = () => {
  const cards = [useAnimation(), useAnimation()];

  const HoverStart = (index) => {
    cards[index].start({ y: "0%" });
  };

  const HoverEnd = (index) => {
    cards[index].start({ y: "100%" });
  };

  return (
    <div className="w-full py-20">
      <div className="w-full px-20 border-b-[1px] border-[#B2B2B2] pb-20">
        <h1 className='font-["Neue_Montreal"] text-7xl text-[#212121] '>
          Featured Projects
        </h1>
      </div>
      <div className="px-5 sm:px-10 md:px-20 pt-10 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <div className="text-2xl text-[#212121] font-['Neue_Montreal'] flex flex-wrap ml-5.5">
          <li>SalienceLabs</li>
        </div>
        <div className="text-lg sm:text-2xl text-[#212121] font-['Neue_Montreal'] sm:text-right mr-156">
          <li>Medallia Experience</li>
        </div>
      </div>
      <div className="px-20">
        <div className="cards w-full flex gap-10 mt-5">
          <motion.div
            onHoverStart={() => HoverStart(0)}
            onHoverEnd={() => HoverEnd(0)}
            className="cardContainer cursor-pointer relative w-1/2 h-[65vh] "
          >
            <h1 className="text-[#CDEA68] absolute flex overflow-hidden left-full -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] text-8xl uppercase leading-none font-['Neue_Montreal'] font-semibold">
              {"SalienceLabs".split("").map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[0]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-2xl overflow-hidden ">
              <img
                className="w-full h-full bg-cover"
                src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-663x551.png"
                alt=""
              />
            </div>
          </motion.div>
          <motion.div
            onHoverStart={() => HoverStart(1)}
            onHoverEnd={() => HoverEnd(1)}
            className="cardContainer cursor-pointer relative w-1/2 h-[65vh] "
          >
            <h1 className="text-[#CDEA68] absolute flex overflow-hidden left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] text-8xl uppercase leading-none font-['Neue_Montreal'] font-semibold">
              {"MedalliaExperience".split("").map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[1]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-2xl overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png"
                alt=""
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Featured;
