import { motion } from "motion/react";
import React from "react";
import { CiLocationArrow1 } from "react-icons/ci";
import bubblesGif from "../assets/Bubbles.gif";

const LandingPage = () => {
  return (
    <div
      data-scroll
      data-scroll-speed="-.4"
      data-scroll-section
      className="w-full top-0 h-screen -mb-[3vw] pt-1 text-black bg-[#F1F1F1]"
    >
      <div className="textstructure mt-50 px-20 flex flex-col ">
        {["We Create", "Eye-Opening", "Presentations"].map((item, index) => {
          return (
            <div className="masker" key={index}>
              <div className="w-fit flex items-end overflow-hidden">
                {index === 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "8.5vw" }}
                    transition={{ ease: [0.76, 0, 0.24, 1], duration: 1.3 }}
                    className="mr-[1vw] w-[8.5vw] h-[5.7vw] -top-[1.1vw] relative bg-cover bg-center bg-[url('https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg')] rounded-md"
                  ></motion.div>
                )}
                <h1 className="uppercase pt-[2vw] -mb-[.7vw] leading-[5.8vw] text-[9vw] font-semibold font-['Founders_Grotesk_X'] ">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
        <div className="w-[40vw] flex justify-center items-center absolute left-[55vw] top-[4vw]">
          <img
            src={bubblesGif}
            alt="Bubbles animation"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="border-t-[1px] border-zinc-700 mt-[14vw] flex justify-between items-center py-6 px-20 ">
        {[
          "For Public and Private Companies",
          "For innovations terms and global brands",
        ].map((item) => (
          <p className=" text-lg leading-none tracking-tight">{item}</p>
        ))}
        <div className="start flex items-center gap-2">
          <div className="px-6 py-2 border-[1px] border-zinc-400 rounded-full font-light text-lg uppercase">
            Start the Project
          </div>
          <div className="w-11 h-11 rounded-full border-zinc-400 border-[1px] flex justify-center items-center text-xl">
            <CiLocationArrow1 />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
