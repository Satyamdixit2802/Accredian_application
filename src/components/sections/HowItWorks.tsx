import Skill from "@/components/Skill"

const HowItWorks = () => {
  return (
     <section id="howItWorks" className="w-full mt-20">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 items-center px-6 md:px-8">
                <div className="mb-10 flex flex-col items-center justify-center gap-3 text-center">
                    <h2 className="text-4xl font-bold capitalize">
                        How we  <span className="text-[#2F80ED]">deliver results</span> that matter?
                    </h2>
                    <p className="text-lg capitalize">
                        A Structured Three-Step Approach to{' '}
                        <span className="text-[#2F80ED]">Skill Development</span>
                    </p>
                </div>
               <div className="grid w-full grid-cols-1 place-items-center gap-10 py-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 xl:gap-12">
                  <Skill
                    step={1}
                    image="/svgexport-14.svg"
                    title="Skill Gap Analysis"
                    description="Assess team skill gaps and developmental needs."
                  />
                  <Skill
                    step={2}
                    image="/svgexport-15.svg"
                    title="Customized Training Plan"
                    description="Create a tailored roadmap addressing organizational goals."
                  />
                  <Skill
                    step={3}
                    image="/svgexport-16.svg"
                    title="Flexible Program Delivery"
                    description="Deliver adaptable programs aligned with industry and organizational needs."
                  />
               </div>
        
            </div>
    </section>
  )
}

export default HowItWorks
