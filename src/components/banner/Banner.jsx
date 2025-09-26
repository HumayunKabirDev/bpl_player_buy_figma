import React from 'react'
import bannerLogo from '../../assets/banner-main.png'
const Banner = () => {
  return (
    <div  className="max-w-[1140px] mx-auto bg-[url(/public/bannerBg.png)] py-[65px] mt-5 rounded-2xl bg-no-repeat bg-cover bg-center">
       <div className="text-white font-sora ">
             <img src={bannerLogo} alt="" className='mx-auto mb-1'/>
             <h1 className='text-center text-[40px] font-bold py-2'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
             <p className='text-center text-[24px] font-inter text-gray-400 pb-3'>Beyond Boundaries Beyond Limits</p>
            <div className="border-2 border-white p-[6px] rounded-2xl w-[200px] mx-auto">
                   <button className='text-[1rem] bg-[#E7FE29] w-full text-[#131313] font-semibold py-2 px-4 rounded-xl'>Claim Free Credit</button>
            </div>
       </div>
    </div>
  )
}

export default Banner
