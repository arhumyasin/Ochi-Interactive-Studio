import React from 'react'

const About = () => {
  return (
    <div className='bg-[#CDEA68]'>
      <div data-scroll data-scroll-speed=".4"  data-scroll-section className='w-full -mt-[14.5vw] px-20 rounded-tl-4xl rounded-tr-4xl bg-[#CDEA68]'>
      <h1 className='text-[#212121] pt-20 text-7xl w-[90%] font-["Neue_Montreal"] '>
        We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.
      </h1>
      <div className='w-full flex gap-5 border-[#99AD53] pt-10 border-t-2 mt-[4vw]'>
        <div className='w-1/2 text-[#212121] font-["Neue_Montreal"] '>
           <h1 className='text-7xl'>How we can help:</h1>
           <button className='flex items-center gap-10 px-10 py-6 mt-10 rounded-full bg-[#0A0A0A] uppercase text-[#E4E4E4] text-xl'>Read More
            <div className='w-3 h-3 bg-[#E4E4E4] rounded-full'></div>
           </button>
        </div>
        <div className='w-1/2 h-[65vh] rounded-3xl pt-[6vw]'> 
        <img src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg" class="rounded-4xl object-cover" alt="" />
        </div>
      </div>
    </div>
    </div>
  )
}

export default About




// data-scroll data-scroll-speed=".4"  data-scroll-section
// -mp-[14.5vw]
// border-[#99AD53]