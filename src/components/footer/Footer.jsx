import React from 'react'

const Footer = () => {
  return (
    <div className=' bg-[#06091A] py-10 mt-[300px] pt-[200px]'>
        <div className="border-2 border-white max-w-[1140px] p-4 rounded-2xl mx-auto mt-[-350px]">
            <div className="bg-[url(/public/footerbg.png)] p-15  rounded-2xl bg-no-repeat bg-cover bg-center font-sora">
                 <h2 className='text-[32px] text-center font-semibold'>Subscribe to our Newsletter</h2> 
                 <p className='text-[20px] text-[#131313]/70 font-inter py-3 font-medium text-center'>Get the latest updates and news right in your inbox!</p>
                 <div className="flex justify-center items-center gap-5">
                    <input type="email" placeholder='Enter your email'  className='border border-[#131313]/40 w-[400px] py-3 rounded-xl focus:outline-none px-5'/>
                    <button className='bg-gradient-to-r from-[#EC7A3B] to-[#FBCA57] py-3 px-5 rounded-xl font-semibold'>Subscribe</button>
                 </div>
            </div>
        </div>
    </div>
  )
}

export default Footer
