import React, { use } from 'react'
import PlayerCard from '../PlayerCatd/PlayerCard';

const AvailablePlayers = ({ playerPromise, setAvailableBalance, availableBalance, parchesPlayers, setParchesPlayers}) => {
    const playerData = use(playerPromise)

    return (
        <div className='max-w-[1140px] mx-auto gap-5 mt-10 grid grid-cols-3 '>
            {
                playerData.map(player=> <PlayerCard parchesPlayers={parchesPlayers} setParchesPlayers={setParchesPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} key={player.id} player={player}/> )
            }
        </div>
    )
}

export default AvailablePlayers
