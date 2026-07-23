import Image from 'next/image'

const CAT = () => {
  return (
    <section id="cat" className="w-full">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-8">
        <Image
          src="/cat.png"
          alt="The CAT Framework: Concept, Application, and Tools"
          width={887}
          height={332}
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="h-auto w-full"
        />
      </div>
    </section>
  )
}

export default CAT
