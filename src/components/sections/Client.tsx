import Clientlogo from '@/components/Clientlogo'

const clientLogos = [
  { src: '/rel.png', alt: 'Reliance logo' },
  { src: '/hcl.png', alt: 'HCL logo' },
  { src: '/ibm.png', alt: 'IBM logo' },
  { src: '/crif.png', alt: 'CRIF logo' },
  { src: '/Artboard 1.svg', alt: 'ADP logo' },
  { src: '/bayer.svg', alt: 'Bayer logo' },
]

const Client = () => {
  return (
    <section className="w-full mt-20" id="clients">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-8">
        <div className="mb-10 flex flex-col items-center justify-center gap-3 text-center">
          <h2 className="text-4xl font-bold">
            Our Proven <span className="text-[#2F80ED]">Partnerships</span>
          </h2>
          <p className="text-lg">
            Successful Collaborations With the{' '}
            <span className="text-[#2F80ED]">Industry&apos;s Best</span>
          </p>
        </div>
        <ul className="flex flex-1 items-center justify-end  mt-15">
          {clientLogos.map((logo) => (
            <li key={logo.src}>
              <Clientlogo src={logo.src} alt={logo.alt} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Client
