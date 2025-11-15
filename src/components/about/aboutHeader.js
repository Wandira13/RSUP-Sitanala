import React from "react"
import Fade from "react-reveal/Fade"

import Image3 from "../../images/dir.jpg"

const AboutHeader = () => {
  return (
    <Fade>
      <div className="overflow-hidden rounded-xl m-4">
    <div className="flex flex-col lg:flex-row items-center lg:items-start m-4">
      <div className="rounded-xl w-full lg:w-1/2 h-80 mt-40 bg-white p-2">
        <img 
          alt="Image" 
          src={Image3} 
          className="w-full h-full object-contain rounded-xl"
        />
      </div>
      <div className="w-full lg:w-1/2 mt-10 lg:mt-40 px-8">
        <h1 className="font-bold text-xl text-black">
          RSUP Dr. Sitanala Tangerang
        </h1>
        <p className="text-black text-lg leading-relaxed mt-4">
          RSUP Dr. Sitanala berkomitmen untuk memberikan pelayanan kesehatan yang komprehensif dan berkualitas sebagai bagian integral dari sistem kesehatan di Indonesia.
        </p>
      </div>

</div>

  <div className="mt-10 px-8">
    <h1 className="font-bold text-xl text-black text-gradient bg-gradient-to-r from-pink to-purple">
    </h1>
    <h2 className="text-black text-6xl font-semibold leading-snug xxs:text-lg xs:text-lg sm:text-3xl lg:text-6xl">
    </h2>
  </div>

</div>

    </Fade>
  )
}

export default AboutHeader
