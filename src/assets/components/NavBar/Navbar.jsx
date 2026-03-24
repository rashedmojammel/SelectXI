import React from 'react';
import navBar from '../../../assets/logo.png'
import dolar from '../../../assets/Dollar.png'




const Navbar = () => {
    return (
    <div className="navbar max-w-[1200px] mx-auto">
  <div className="flex-1 ">
    <a className=" text-xl"> 
      <img className="w-[50px] h-[50px]" src={navBar}></img>
    </a>
  </div>
  <div className="flex space-x-2 items-center">
    <ul className='flex space-x-3 text-gray-400'>
        <li><a>Home</a></li>
        <li><a>Fixture</a></li>
        <li><a>Teams</a></li>
        <li><a>Schedule</a></li>
    </ul>
    <span className='pl-15'>6000000</span>
    <span>Coins</span>
    <span><img src={dolar}></img></span>
  </div>
</div>
    );
};

export default Navbar;