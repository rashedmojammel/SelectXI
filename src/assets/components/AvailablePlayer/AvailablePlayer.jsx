import React, { use } from 'react';

import userImg from '../../../assets/User.png'
import userFlag from '../../../assets/Report.png'


const AvailablePlayer = ({playerPromise}) => {

  

    const playerData = use(playerPromise)
    console.log(playerData);
    return (
        
    // "player_image": "https://example.com/images/naim_sheikh.jpg",
    // "player_name": "Mohammad Naim Sheikh",
    // "player_country": "Bangladesh",
    // "player_role": "Opening Batter",
    // "player_rating": 89,
    // "player_bating_style": "Left-hand bat",
    // "player_price": "1.10 Crore BDT"
        <div className='max-w-[1200px] mx-auto grid grid-cols-3 gap-3'>

        {
            playerData.map(player =>
                        <div className="card bg-base-100 w-96 shadow-sm p-4">
  <figure>
    <img className = 'w-full h-[200px] object-cover object-top'
      src={player.player_image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <div className='flex items-center space-x-1'>
        <img className='w-[25px] h-[25px]' src={userImg}></img>
        <h2 className="card-title">{player.player_name}</h2>
    </div>
    <div className='flex justify-between border-b-1 border-gray-200 pb-2 '> 
        <div className='flex items-center '>
            <img className='w-[20px] h-[20px]' src={userFlag}></img>
            <h3 className='ml-2 text-gray-500'>{player.player_country}</h3>
        </div>
        <button className='btn rounded-2xl bg-gray-100'>{player.player_role}</button>
    </div>
    <div className='flex justify-between mt-2'>
        <span className='font-bold'>Rating</span>
        <span className='text-gray-500'>{player.player_rating}</span>
    </div>
    <div className='flex justify-between mt-2'>
        <span className='font-bold'>{player.player_bating_style}</span>
        <span className='text-gray-500'>Right Hand bowl</span>
    </div>
    
    <div className='card-actions mt-4 justify-end items-center'>
         <p className=' font-bold'>Price : ${player.player_price}</p>
        <button className="btn rounded-2xl">Choose Player</button>
    </div>
    
      
    </div>
  </div>

            )
        }
    
</div>
            
      
    );
};

export default AvailablePlayer;