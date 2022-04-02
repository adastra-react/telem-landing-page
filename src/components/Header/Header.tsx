import React from 'react';
import './Header.css';
import Logo from '../../assets/images/SVG/logo-outline.svg';
// const Logo = require("../../assets/images/SVG/logo.svg") as string;


function Header() {
  return (
    <div className='header'>
        <div className='logo-cont'>
            <img className='logo-img' src={Logo} />
            <h1 className='logo-text'>telem</h1>
        </div>

        <button className='early-access-button' >Request early access</button>
    </div>
  )
}

export default Header