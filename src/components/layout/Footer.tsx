import Image from 'next/image'

const Footer = () => {
  return (
    <footer className="flex items-center justify-center mt-20 mb-5">
      <div className="flex flex-col " >
        <div className=" flex items-center justify-end">
          <div>
            <span><Image src = '/logo.webp' alt='accredian company logo' height={100} width={100} /></span><br />
            
          </div>
        </div>
        <div></div>
        <div></div>

      <p>© 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved</p>
    </div>
    </footer>
  )
}

export default Footer
