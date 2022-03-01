import React from 'react';
import './Header.css';

function Header() {
  return (
    <div className='header'>
        <div className='logo-cont'>
            <img src="" />
            <h1 className='logo-text'>TELEM</h1>
        </div>

        <button className='early-access-button' >Request early access</button>
    </div>
  )
}

export default Header