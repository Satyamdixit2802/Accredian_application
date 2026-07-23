import Image from 'next/image'

const CAT = () => {
  return (
    <section id="cat" className="w-full mt-10">
      <div className="mx-auto bg-blue-20 flex w-full max-w-7xl flex-col gap-8 items-center px-6 py-4  md:px-8">
         <div className="mb-10 flex flex-col items-center justify-center gap-3 text-center">
                    <h2 className="text-4xl font-bold">
                        The <span className="text-[#2F80ED]"> Cat FrameWordk</span>
                    </h2>
                    <p className="text-lg capitalize">
                        Our proven approach to  
                        <span className="text-[#2F80ED]"> learning excellence</span>
                    </p>
                </div>
       <div>
         <Image
          src="/cat.svg"
          alt="The CAT Framework: Concept, Application, and Tools"
          width={600}
          height={332}
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="h-auto w-4xl "
        />
       </div>
      </div>
    </section>
  )
}

export default CAT
