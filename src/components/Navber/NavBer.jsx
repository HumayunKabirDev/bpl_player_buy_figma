import React from 'react'
import currency from '../../assets/Currency.png'
import logo from '../../assets/logo.png'

const NavBer = ({ availableBalance }) => {
  return (

    <div className="bg-white/50 backdrop-blur-md backdrop-saturate-100 sticky top-0 z-10">
      <div className="navbar max-w-[1140px] mx-auto ">
        <div className="flex-1">
          <a href="">
            <img src={logo} alt="" className='w-10' />
          </a>
        </div>

        <div className="flex">
          <button className="flex items-center gap-2 font-bold font-sora text-[18px]">
            <span>{availableBalance}</span>
            <p>Coin</p>
            <img src={currency} alt="" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default NavBer
