'use client'
import AccredianEdge from "@/components/sections/AccredianEdge";
import Client from "@/components/sections/Client";
import Hero from "@/components/sections/Hero"
import Stats from "@/components/sections/Stats"
import CAT from "@/components/sections/CAT"




export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
     
      <main className="flex  flex-col gap-16 mt-35  items-center jsutify-between px-30">
       
          <Hero />
          <Stats/>
          <Client />
          <AccredianEdge />
          <CAT />
       
        
       
      </main>
    </div>
  );
}
