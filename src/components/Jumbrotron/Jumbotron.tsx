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
                    <h2 className='jumbotron-item-cont-header'>Private Connections</h2>
                    <p className='jumbotron-item-subject'>Connect and control devices added to your gateway securely and privately using end to end connection.</p>
                </div>
            </div>
            <div className="jumbotron-container">
                <div className='jumbotron-item-cont'>
                    <div className='jumbotron-item-img-cont'>
                        <img className='jumbotron-item-img' src={SatelliteIcon} alt="" />
                    </div>
                    <h2 className='jumbotron-item-cont-header'>Multiple Space Management</h2>
                    <p className='jumbotron-item-subject'>Select from a list of smart buildings/spaces to control from our mobile app. Manage from our web app.</p>
                </div>
            </div>
            <div className="jumbotron-container">
                <div className='jumbotron-item-cont'>
                    <div className='jumbotron-item-img-cont'>
                        <img className='jumbotron-item-img' src={MotherBoardIconNoOutline} alt="" />
                    </div>
                    <h2 className='jumbotron-item-cont-header'>Uptime and Updates</h2>
                    <p className='jumbotron-item-subject'>We ensure that connected gateway systems gets updated and maintain system uptime.</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Jumbotron