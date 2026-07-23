import Image from 'next/image'
import {MonitorCheck, MonitorX, GraduationCap, BriefcaseBusiness} from 'lucide-react'
import FeatureCard from '@/components/FeatureCard'
import Card from '@/components/Card'

 const audience = [
  {
    title: "Tech Professionals",
    description:
      "Enhance expertise, embrace tech, drive innovation.",
    icon: <MonitorCheck className="h-12 w-12" />,
  },
  {
    title: "Non-Tech Professionals",
    description:
      "Adapt digitally, collaborate in tech environments.",
    icon: <MonitorX className="h-12 w-12" />,
  },
  {
    title: "Emerging Professionals",
    description:
      "Develop powerful skills for rapid career growth.",
    icon: <GraduationCap className="h-12 w-12" />,
  },
  {
    title: "Senior Professionals",
    description:
      "Strengthen leadership, enhance strategic decisions.",
    icon: <BriefcaseBusiness className="h-12 w-12" />,
  },
];


const AccredianEdge = () => {
  return (
     <section  className="w-full mt-10" id="accredian">
        <div className="flex flex-col items-center justify-between px-8 gap-12">
            <div className="flex flex-col gap-3 mb-10 items-center justify-center">
                <h2 className="text-4xl font-bold">The <span className="text-[#2F80ED]">Accredian Edge</span></h2>
                <p className="font-medium text-lg text-gray-700">Key Aspects of <span className="text-[#2F80ED]" >Our Strategic Training</span></p>
            </div>
            <div className="max-w-7xl" >
              <Image
                src="/accredianwork.png"
                alt="Accredian strategic training framework"
                width={800}
                height={600}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="h-auto w-full"
              />
            </div>
            <div className="mt-8">
                 <div className="flex flex-col gap-3 mb-10 items-center justify-center">
                <h2 className="text-4xl font-bold">Our <span className="text-[#2F80ED]">Domain Expertise</span></h2>
                <p className="font-medium text-lg text-gray-700"> <span className="text-[#2F80ED]" >Specialized Programs </span>Designed to Fuel Innovation</p>
            </div>
            <div className="grid grid-cols-3 gap-4 place-items-center md:grid-cols-3"> 
             <div className="flex  w-full justify-center"><FeatureCard image="/svgexport-3.svg" title= "Product & Innovation hub" /></div>
             <div className="flex  w-full justify-center"><FeatureCard image="/svgexport-4.svg" title= "Gen-Ai Mastery" /></div>
             <div className="flex h-full w-full justify-center"><FeatureCard image="/svgexport-5.svg" title= "Leadership Evaluation" /></div>
             <div className="flex h-full w-full justify-center"><FeatureCard image="/svgexport-6.svg" title= "Tech & Data Insights" /></div>
             <div className="flex h-full w-full justify-center"><FeatureCard image="/svgexport-7.svg" title= "Operation Excellence" /></div>
             <div className="flex h-full w-full justify-center"><FeatureCard image="/svgexport-8.svg" title= "Digital Enterprise" /></div>
             <div className="flex h-full w-full justify-center md:col-start-2"><FeatureCard image="/svgexport-9.svg" title= "Fintech Innovation Lab" /></div>
            
            </div>
            </div>
            <div className="mt-15">
                 <div className=" ">
                 <div className="flex flex-col gap-3 mb-10 items-center justify-center ">
                <h2 className="text-4xl font-bold">Tailored <span className="text-[#2F80ED]">Course Segmentation</span></h2>
                <p className="font-medium text-lg text-gray-700">Explore <span className="text-[#2F80ED]" >Custom-fit Courses </span>Designed to Address Every Professional Focus</p>
            </div>
            <div className="grid grid-cols-4 gap-4 ">
               <div className="flex h-full w-full justify-center"><Card image="/project-management-v2.webp" title="Program Specific" subtitle="Certificate, Executive, Post Graduate Certificate" /></div>
               <div className="flex h-full w-full justify-center"><Card image="/digital-transformation-v2.webp" title="Industry Specific" subtitle="IT, Healthcare, Retail, Finance, Education, Manufacturing" /></div>
               <div className="flex h-full w-full justify-center"><Card image="/data-science-v2.webp" title="Topic Specific" subtitle="Machine Learning, Design, Analytics, Cybersecurity, Cloud" /></div>
               <div className="flex h-full w-full justify-center"><Card image="/senior-management-v2.webp" title="Level Specific" subtitle="Senior Leadership, Mid-Career Professionals, Freshers" /></div>

            </div>
            </div>

        </div>
        <div className="mx-auto my-10 max-w-7xl rounded-3xl bg-[#1E73EA] px-8 py-10 text-white lg:px-14">
           <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* Left Section */}
        <div className="flex flex-col justify-between h-full">
          <div>
            <p className="text-2xl font-semibold">Who Should Join?</p>

            <h2 className="mt-2 text-5xl font-bold leading-tight">
              Strategic Skill Enhancement
            </h2>
          </div>

          {/* Image Placeholder */}
          <div className="mt-10 flex justify-center lg:justify-start">
            <Image
              src="/imagehuman.png" // <-- Replace with your image
              alt="Strategic Skill Enhancement"
              width={420}
              height={420}
              className="object-contain"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="grid gap-12 sm:grid-cols-2">
          {audience.map((item) => (
            <div key={item.title}>
              <div className="mb-5">{item.icon}</div>

              <h3 className="text-3xl font-bold">
                {item.title}
              </h3>

              <p className="mt-2 text-lg leading-8 text-blue-100">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
        </div>
      </div>
    </section>
  )
}

export default AccredianEdge
