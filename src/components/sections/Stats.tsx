'use client'

const Stats = () => {
  return (
        <section id="stats" className="w-full mt-20">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 items-center px-6 md:px-8">
                <div className="mb-10 flex flex-col items-center justify-center gap-3 text-center">
                    <h2 className="text-4xl font-bold">
                        Our <span className="text-[#2F80ED]">Track Record</span>
                    </h2>
                    <p className="text-lg">
                        The Numbers Behind{' '}
                        <span className="text-[#2F80ED]">Our Success</span>
                    </p>
                </div>
                <div className="grid w-full grid-cols-1 md:grid-cols-3">
                    <div className="flex flex-col items-center justify-center gap-5 px-6 py-4 text-center md:border-r md:border-gray-300">
                        <span className="flex h-12 min-w-20 items-center justify-center rounded-4xl bg-blue-400 px-6 py-3 text-2xl font-bold text-blue-700">
                            10k+
                        </span>
                        <p>Professionals trained for exceptional career success</p>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-5 border-t border-gray-300 px-6 py-4 text-center md:border-t-0 md:border-r">
                        <span className="flex h-12 min-w-20 items-center justify-center rounded-4xl bg-blue-400 px-6 py-3 text-2xl font-bold text-blue-700">
                            200+
                        </span>
                        <p>Sessions delivered with unmatched learning excellence</p>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-5 border-t border-gray-300 px-6 py-4 text-center md:border-t-0">
                        <span className="flex h-12 min-w-20 items-center justify-center rounded-4xl bg-blue-400 px-6 py-3 text-2xl font-bold text-blue-700">
                            5k+
                        </span>
                        <p>Active learners engaged in dynamic courses</p>
                    </div>
        </div>
            </div>
    </section>
  )
}

export default Stats
