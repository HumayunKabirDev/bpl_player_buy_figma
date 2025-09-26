import React, { useState } from 'react'
import userImg from '../../assets/user_1.png'
import { toast } from 'react-toastify';

const PlayerCard = ({ player, setAvailableBalance, availableBalance, parchesPlayers, setParchesPlayers }) => {

    const [isSelected, setIsSelected] = useState(false)

    const handleSelected = (playerData) => {
        const playerPrice = parseInt(playerData.price.split("USD").join(""))
        if(availableBalance < playerPrice){
            toast("Wow Sorry Not Enough Coin!")
            return
        }
        if(parchesPlayers.length === 6){
            toast("6 Player already selected!")
            return
        }
        setIsSelected(true);
        setAvailableBalance(availableBalance - playerPrice);

        setParchesPlayers([...parchesPlayers,playerData])
        toast("player purchased")
    };

    return (
        <div className="card shadow-md p-4 font-sora border-[2px] border-gray-200">
            <figure>
                <img
                    src={player.Player_image}
                    alt="Shoes" className='w-full rounded-2xl h-[250px] object-cover object-top' />
            </figure>
            <div className="">
                <div className="flex items-center gap-3 my-3">
                    <img src={userImg} alt="" className='w-[20px] h-[20px]' />
                    <h2 className="card-title">{player.Player_name}</h2>
                </div>

                <div className="flex items-center justify-between border-b-[2px] border-gray-300 pb-3">
                    <div className="flex items-center gap-2">
                        <img src={player.flag} alt="" className='w-5 h-4' />
                        <h3 className='text-gray-500'>{player.Player_country}</h3>
                    </div>
                    <h3 className='py-2 px-4 bg-gray-100 text-[14px] rounded-md font-semibold'>{player.Player_role}</h3>
                </div>

                <div className="flex items-center justify-between font-bold my-3">
                    <h4>Rating</h4>
                    <span>{player.rating}</span>
                </div>

                <div className="flex items-center justify-between">
                    <h3 className='font-bold'>{player.batting_style}</h3>
                    <h4 className='text-gray-500'>{player.balling_style}</h4>
                </div>

                <div className="flex items-center justify-between">
                    <h3 className='font-bold'>Price: $<span>{player.price}</span></h3>
                    <button disabled={isSelected} onClick={() => {handleSelected(player)}} className='btn bg-[#E7FE29]'>
                        {isSelected === true ? "Selected" : "Choose Player"}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PlayerCard
