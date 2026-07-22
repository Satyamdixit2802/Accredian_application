import React from 'react'
import Image from 'next/image'

const Navbar = () => {
  return (
    <div>
      <Image src="/logo.webp" alt="Profile" width={100} height={100}></Image>
    </div>
  )
}

export default Navbar
