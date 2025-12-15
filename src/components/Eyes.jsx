// import React, { useEffect, useState } from "react";

// const Eyes = () => {
    
//     const [rotate, setRotate] = useState(0);

//   useEffect(() => {
//     window.addEventListener("mousemove", (e) => {
//         let mouseX = e.clientX;
//         let mouseY = e.clientY;
        
//         let deltaX = mouseX - window.innerWidth/2;
//         let deltaY = mouseY - window.innerHeight/2;
             
//         let angle = Math.atan2(deltaX, deltaY) * (180/Math.PI);
//         setRotate(angle - 180);
//     });
//     return () => { 
//         window.removeEventListener("mousemove");
//     }

//   });

//   return (
//     <div className="eyes w-full h-screen overflow-hidden ">
//       <div className='relative w-full h-full bg-cover bg-center bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-scaled.jpg")]'>
//         <div className="flex justify-center gap-11 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]">
//           <div className="flex justify-center items-center w-[15vw] h-[15vw] bg-zinc-200 rounded-full ">
//             <div className="relative w-2/3 h-2/3 bg-black rounded-full">
//               <div style={{transform:` rotate(${rotate}deg)`}} className="line absolute  top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-8">
//                 <div className="w-8 h-8 bg-zinc-100 rounded-full"></div>
//               </div>
//             </div>
//           </div>
//           <div className="flex justify-center items-center w-[15vw] h-[15vw] bg-zinc-200 rounded-full ">
//             <div className="relative w-2/3 h-2/3 bg-black rounded-full">
//               <div style={{transform:`rotate(${rotate}deg)`}} className="line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-8">
//                 <div className="w-8 h-8 bg-zinc-100 rounded-full"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Eyes;


import React, { useEffect, useState } from "react";

const Eyes = () => {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // find center of screen
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      // difference between mouse and center
      const deltaX = mouseX - centerX;
      const deltaY = mouseY - centerY;

      // correct order for atan2
      const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

      setRotate(angle-180);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);



  return (
    <div className="eyes w-full h-screen overflow-hidden min-h-screen">
      <div data-scroll data-scroll-speed="-.7"  data-scroll-section className='relative will-change-transform  w-full h-full bg-cover bg-center bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-scaled.jpg")]'>
        <div className="flex justify-center gap-11 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]">
          {/* Left Eye */}
          <div className="flex justify-center items-center w-[15vw] h-[15vw] bg-zinc-200 rounded-full">
            <div className="relative w-2/3 h-2/3 bg-black rounded-full">
              <div
                style={{ transform: `rotate(${rotate}deg)` }}
                className="line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-8"
              >
                <div className="w-8 h-8 bg-zinc-100 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Right Eye */}
          <div className="flex justify-center items-center w-[15vw] h-[15vw] bg-zinc-200 rounded-full">
            <div className="relative w-2/3 h-2/3 bg-black rounded-full">
              <div
                style={{ transform: `rotate(${rotate}deg)` }}
                className="line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-8"
              >
                <div className="w-8 h-8 bg-zinc-100 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Eyes;
