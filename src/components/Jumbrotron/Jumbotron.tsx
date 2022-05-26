import React from 'react'
import './Jumbotron.css';
import EyeScanerIcon from '../../assets/icons/SVG/eye-scanner.svg'
import SatelliteIcon from '../../assets/icons/SVG/satellite.svg'
import MotherBoardIcon from '../../assets/icons/SVG/motherboard.svg'
import MotherBoardIconNoOutline from '../../assets/images/SVG/motherboard-no-outline.svg'
import UpdateIcon from '../../assets/icons/SVG/update.svg'
import PlaceHolder2 from '../../assets/images/softwaredevelopment.png'

function Jumbotron() {
  return (
    <div className='jumbotron'>
        <div className="jumbotron-outter-cont">
            <div className="jumbotron-container">
                <div className='jumbotron-item-cont'>
                    <div className='jumbotron-item-img-cont'>
                        <img className='jumbotron-item-img' src={EyeScanerIcon} alt="" />
                    </div>
                    <h2 className='jumbotron-item-cont-header'>1. Sign Up</h2>
                    <p className='jumbotron-item-subject'>Gain access to our platform and fill out additional account creation information.</p>
                </div>
            </div>
            <div className="jumbotron-container">
                <div className='jumbotron-item-cont'>
                    <div className='jumbotron-item-img-cont'>
                        <img className='jumbotron-item-img' src={SatelliteIcon} alt="" />
                    </div>
                    <h2 className='jumbotron-item-cont-header'>2. Select Plan</h2>
                    <p className='jumbotron-item-subject'>Select plan and schedule to get equipment intalled by our technical team.</p>
                </div>
            </div>
            <div className="jumbotron-container">
                <div className='jumbotron-item-cont'>
                    <div className='jumbotron-item-img-cont'>
                        <img className='jumbotron-item-img' src={MotherBoardIconNoOutline} alt="" />
                    </div>
                    <h2 className='jumbotron-item-cont-header'>3. Manage Airbnb's</h2>
                    <p className='jumbotron-item-subject'>Manage/setup smart airbnb & self-checkin credentials for guests.</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Jumbotron