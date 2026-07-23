'use client'
import AccredianEdge from "@/components/sections/AccredianEdge";
import Client from "@/components/sections/Client";
import Hero from "@/components/sections/Hero"
import Stats from "@/components/sections/Stats"
import CAT from "@/components/sections/CAT"
import HowItWorks from "@/components/sections/HowItWorks";
import FAQ from "@/components/sections/FAQ";
import Testimonials from "@/components/sections/Testimonials";




export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
     
      <main className="mt-24 flex w-full flex-col items-center gap-20 px-4 sm:mt-28 sm:gap-24 sm:px-6 md:px-8">
       
          <Hero />
          <Stats/>
          <Client />
          <AccredianEdge />
          <CAT />
          <HowItWorks />
          <FAQ />
          <Testimonials/>
       
        
       
      </main>
    </div>
  );
}
