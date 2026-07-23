'use client'
import AccredianEdge from "@/components/sections/AccredianEdge";
import Client from "@/components/sections/Client";
import Hero from "@/components/sections/Hero"
import Stats from "@/components/sections/Stats"
import CAT from "@/components/sections/CAT"
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";




export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
     
      <main className="mt-35 flex w-full flex-col items-center justify-between gap-16 px-6 md:px-8">
       
          <Hero />
          <Stats/>
          <Client />
          <AccredianEdge />
          <CAT />
          <HowItWorks />
          <Testimonials/>
       
        
       
      </main>
    </div>
  );
}
