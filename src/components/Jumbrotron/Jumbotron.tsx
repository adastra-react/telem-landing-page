import React from 'react'
import './Jumbotron.css';
import PlaceHolder from '../../assets/images/engineer.png'
import PlaceHolder1 from '../../assets/images/software.png'
import PlaceHolder2 from '../../assets/images/softwaredevelopment.png'

function Jumbotron() {
  return (
    <div className='jumbotron'>
        <div className="jumbotron-container">
            <div className='jumbotron-item-cont'>
                <div className='jumbotron-item-img-cont'>
                    <img className='jumbotron-item-img' src={PlaceHolder2} alt="" />
                </div>
                <h2 className='jumbotron-item-cont-header'>Faster than API</h2>
                <p className='jumbotron-item-subject'>Our system resolves conflicts automatically so you don't have to worry about realtime collaboration or offline support.</p>
            </div>
        </div>
        <div className="jumbotron-container">
            <div className='jumbotron-item-cont'>
                <div className='jumbotron-item-img-cont'>
                    <img className='jumbotron-item-img' src={PlaceHolder2} alt="" />
                </div>
                <h2 className='jumbotron-item-cont-header'>Faster than API</h2>
                <p className='jumbotron-item-subject'>Our system resolves conflicts automatically so you don't have to worry about realtime collaboration or offline support.</p>
            </div>
        </div>
        <div className="jumbotron-container">
            <div className='jumbotron-item-cont'>
                <div className='jumbotron-item-img-cont'>
                    <img className='jumbotron-item-img' src={PlaceHolder2} alt="" />
                </div>
                <h2 className='jumbotron-item-cont-header'>Faster than API</h2>
                <p className='jumbotron-item-subject'>Our system resolves conflicts automatically so you don't have to worry about realtime collaboration or offline support.</p>
            </div>
        </div>
    </div>
  )
}

export default Jumbotron