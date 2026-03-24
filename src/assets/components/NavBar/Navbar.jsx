import React from 'react';
import navBar from '../../../assets/logo.png'
import dolar from '../../../assets/Dollar.png'



const Navbar = () => {
    return (
    <div className="navbar bg-base-100 shadow-sm max-w-[1200px] mx-auto">
  <div className="flex-1 ">
    <a className=" text-xl"> 
      <img className="w-[50px] h-[50px]" src={navBar}></img>
    </a>
  </div>
  <div className="flex space-x-2 items-center">
    <span>6000000</span>
    <span>Coins</span>
    <span><img src={dolar}></img></span>
  </div>
</div>
    );
};

export default Navbar;