
import Image from 'next/image'

interface Pr {
    src : string
    alt : string
}
const Clientlogo = (props : Pr) => {
  return (
    <div className="flex h-24 w-40 items-center justify-center">
      <Image
        src={props.src}
        alt={props.alt}
        width={180}
        height={100}
        sizes="160px"
        className="h-auto max-h-20 w-auto max-w-36 object-contain"
      />
    </div>
  )
}

export default Clientlogo
