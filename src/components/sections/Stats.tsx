

const Stats = () => {
  return (
    <section id="stats" w-full>
        <div className="flex flex-col items-center justify-between px-8">
            <div>
                <h1 className="text-4xl">Our <span className="text-[#2F80ED]">Track Record</span></h1>
                <p>The Numbers Behind <span className="text-[#2F80ED]" >Our Success</span></p>
            </div>
            <div className="grid grid-cols-3 gap-5">
                <div className="flex flex-col items-center justify-between gap-5">
                    <span className="h-12 w-18 text-blue-700 text-2xl font-bold bg-blue-400 rounded-4xl px-3 py-2">10k+</span>
                    <p>Professionals trained for exceptional career success</p>
                </div>
                <div className="flex flex-col items-center justify-between gap-5">
                    <span className="h-12 w-18 text-blue-700 text-2xl font-bold bg-blue-400 rounded-4xl px-3 py-2">10k+</span>
                    <p>Professionals trained for exceptional career success</p>
                </div>
                <div className="flex flex-col items-center justify-between gap-5">
                    <span className="h-12 w-18 text-blue-700 text-2xl font-bold bg-blue-400 rounded-4xl px-3 py-2">10k+</span>
                    <p>Professionals trained for exceptional career success</p>
                </div>
                
                
               

            </div>
        </div>
    </section>
  )
}

export default Stats
