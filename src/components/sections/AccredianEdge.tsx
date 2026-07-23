import Image from 'next/image'

const AccredianEdge = () => {
  return (
     <section  className="w-full" id="accredian">
        <div className="flex flex-col items-center justify-between px-8 gap-10">
            <div className="flex flex-col gap-3 mb-10 items-center justify-center">
                <h2 className="text-4xl font-bold">The <span className="text-[#2F80ED]">Accredian Edge</span></h2>
                <p className="font-medium text-lg text-gray-700">Key Aspects of <span className="text-[#2F80ED]" >Our Strategic Training</span></p>
            </div>
            <div className="max-w-7xl" >
           < Image  src = "/accredianwork.png" alt="accredian work"  width={800}
  height={600}
  style={{ width: '100%', height: 'auto' }} />
            </div>
            <div>
                 <div className="flex flex-col gap-3 mb-10 items-center justify-center">
                <h2 className="text-4xl font-bold">Our <span className="text-[#2F80ED]">Domain Expertise</span></h2>
                <p className="font-medium text-lg text-gray-700"> <span className="text-[#2F80ED]" >Specialized Programs </span>Designed to Fuel Innovation</p>
            </div>
            <div className="grid grid-cols-3 gap-4"> 
             <div className="w-30 h-12 bg-white border-2 border-black shadow-2xl rounded-2xl"></div>
             <div className="w-30 h-12 bg-white border-2 border-black shadow-2xl rounded-2xl"></div>
             <div className="w-30 h-12 bg-white border-2 border-black shadow-2xl rounded-2xl"></div>
             <div className="w-30 h-12 bg-white border-2 border-black shadow-2xl rounded-2xl"></div>
             <div className="w-30 h-12 bg-white border-2 border-black shadow-2xl rounded-2xl"></div>
             <div className="w-30 h-12 bg-white border-2 border-black shadow-2xl rounded-2xl"></div>
             <div className="w-30 h-12 bg-white border-2 border-black shadow-2xl rounded-2xl"></div>
            
            </div>
            </div>
    </div>
   
    </section>
  )
}

export default AccredianEdge
