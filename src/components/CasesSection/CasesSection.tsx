import React, { useEffect, useState, Suspense, useRef } from 'react';
import Hotelicon from '../../assets/images/SVG/hotel.svg';
import HouseIcon from '../../assets/images/SVG/house.svg';
import HooksIcon from '../../assets/images/SVG/hooks.svg';
import KeyCardIcon from '../../assets/images/SVG/key-card.svg';
import './CasesSection.css';

function CasesSection() {

  return (
    <div className='case-section'>
        <section className="usecase-section-cont" >
            <div className='usecase-section-header-cont'>
                <h2 className="usecase-section-header">Use Cases</h2>
            </div>
            {/* <div className='max-cont'> */}
              <div className='usecase-card-cont'>
                <div className="usecase-card">
                  <div className="card-header-cont">
                    <img className='card-icon' src={HouseIcon} alt=""/>
                  </div>
                  <div className="card-text-cont">
                    <p className='card-text'>adipisicing elit. Repudiandae expedita fugiat voluptates ex porro, voluptatibus consequuntur sit at.</p>
                  </div>
                  <div className="card-link-cont">
                    <a className='card-link' href="">Link</a>
                  </div>
                </div>
                <div className="usecase-card">
                  <div className="card-header-cont">
                    <img className='card-icon' src={KeyCardIcon} alt=""/>
                  </div>
                  <div className="card-text-cont">
                    <p className='card-text'>adipisicing elit. Repudiandae expedita fugiat voluptates ex porro, voluptatibus consequuntur sit at.</p>
                  </div>
                  <div className="card-link-cont">
                    <a className='card-link' href="">Link</a>
                  </div>
                </div>
                <div className="usecase-card">
                  <div className="card-header-cont">
                    <img className='card-icon' src={HooksIcon} alt=""/>
                  </div>
                  <div className="card-text-cont">
                    <p className='card-text'>adipisicing elit. Repudiandae expedita fugiat voluptates ex porro, voluptatibus consequuntur sit at.</p>
                  </div>
                  <div className="card-link-cont">
                    <a className='card-link' href="">Link</a>
                  </div>
                </div>
              </div>
            {/* </div> */}
           
            
        </section>
    </div>
  )
}

export default CasesSection