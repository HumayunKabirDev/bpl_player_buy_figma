import React from 'react'
import SelectedCard from '../SelectedCard/SelectedCard'


const SelectedPlayer = ({ parchesPlayers, removePlayer, setToggle }) => {


    return (
        <div className='max-w-[1140px] mx-auto'>
            {
                parchesPlayers.map(player => <SelectedCard key={player.id} removePlayer={removePlayer} player={player}></SelectedCard>)
            }
            <div className="border-2 border-gray-400 p-[6px] mt-5 rounded-2xl w-[200px]">
                <button onClick={() => setToggle(true)} className='text-[1.25rem] bg-[#E7FE29] w-full text-[#131313] font-semibold py-3 px-4 rounded-xl'>Add More Player</button>
            </div>
        </div>
    )
}

export default SelectedPlayer
