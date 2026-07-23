import Image from 'next/image'
import {CheckCircle} from "lucide-react"

const Hero = () => {
  return (
    <section className= "w-full " id="home">
      <div className="mx-auto max-w-7xl bg-[#EEF4FC] rounded-[32px] px-14  ">
     <div className="flex items-center justify-between gap-10">
       <div >
        <h1 className="max-w-xl text-6xl leading-[1.1] font-bold text-black tracking-[-0.04em] px-auto">Next-Gen{" "} <span className="text-[#2F80ED]">Expertise</span> <br />For Your{" "} <span className="text-[#2F80ED]">Enterprise</span></h1>
         <p className="mt-10 max-w-lg text-2xl  text-gray-900 mb-6">
              Cultivate high-performance teams through expert learning.
            </p>
            <div className= "flex items-center justify-between">
           {[
                "Tailored Solutions",
                "Industry Insights",
                "Expert Guidance",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center  gap-2 text-[15px] font-[500]"
                >
                 <Image src="/svgexport-2.svg" alt="A check image" width={25} height={25} />
                  {item}
                </div>
              ))}
            </div>

            <button className="mt-12 rounded-xl border-2 border-black bg-[#2F80ED] px-4 py-1.5 text-2xl font-medium text-white shadow-md transition hover:scale-90 hover:bg-[#2468C8] cursor-pointer">
              Enquire Now
            </button>
      </div>
     <div className=" flex justify-center">
      <div className=" h-140 w-full max-w-155">
         
      <Image src = "/corporate-big-hero-v4.webp" alt="An corporate image" 
         width={300} 
      height={0}  
      style={{ width: '590px', height: 'auto' }}
       />
     

      </div>
     </div>
     </div>
     
    </div>
    </section>
  )
}

export default Hero
