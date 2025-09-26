import React from 'react'
import deleteLogo from '../../assets/delectPlayer.png'

const SelectedCard = ({player,removePlayer }) => {

    const handleRemove = () => {
        removePlayer(player)
    }
    
    return (
        <div>
            <div className=" flex justify-between items-center mt-5 font-sora border-[2px] border-gray-200 py-2 px-5 rounded-2xl">
                <div className="flex items-center gap-3">
                    <img src={player.Player_image} alt="" className='w-20 h-20 object-cover object-top rounded-2xl' />
                    <div className="">
                        <h3 className='font-bold'>{player.Player_name}</h3>
                        <p className='text-[14px]'>{player.Player_role}</p>
                    </div>
                </div>

                <div onClick={handleRemove}>
                    <img src={deleteLogo} alt="" />
                </div>
            </div>
        </div>
    )
}

export default SelectedCard
