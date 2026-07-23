

const Stats = () => {
  return (
    <section id="stats" w-full>
        <div className="flex flex-col items-center justify-between px-8">
            <div className="flex flex-col gap-3 mb-10">
                <h2 className="text-4xl">Our <span className="text-[#2F80ED]">Track Record</span></h2>
                <p className="text-lg">The Numbers Behind <span className="text-[#2F80ED]" >Our Success</span></p>
            </div>
            <div className="grid grid-cols-3 gap-5">
                <div className="flex flex-col items-center justify-center gap-5">
                    <span className="h-12 w-18 text-blue-700 text-2xl font-bold bg-blue-400 rounded-4xl px-6 py-3 flex items-start justify-between">10k+</span>
                    <p>Professionals trained for exceptional career success</p>
                    
                </div>
                <div className="h-24 w-px bg-gray-300"></div>
                
                <div className="flex flex-col items-center justify-between gap-5">
                    <span className="h-12 w-18 text-blue-700 text-2xl font-bold bg-blue-400 rounded-4xl px-6 py-3 flex items-start justify-between">200+</span>
                    <p>Sessions delivered with unmatched learning excellence</p>
                </div>
                <div className="h-24 w-px bg-gray-300"></div>
                <div className="flex flex-col items-center justify-between gap-5">
                    <span className="h-12 w-18 text-blue-700 text-2xl font-bold bg-blue-400 rounded-4xl px-6 py-3 flex items-start justify-between">5k+</span>
                    <p>Active learners engaged in dynamic courses</p>
                </div>
                <div className="h-24 w-px bg-gray-300"></div>
                
                
               

            </div>
        </div>
    </section>
  )
}

export default Stats
