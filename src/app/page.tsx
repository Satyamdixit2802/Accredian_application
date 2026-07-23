'use client'
import Hero from "@/components/sections/Hero"
import Stats from "@/components/sections/Stats"




export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
     
      <main className="flex  flex-col gap-16 mt-35  items-center jsutify-between px-30">
       
          <Hero />
          <Stats/>
       
       
        
       
      </main>
    </div>
  );
}
