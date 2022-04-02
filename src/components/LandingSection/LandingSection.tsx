import React from 'react';
import './LandingSection.css';
import SmartCityImage from '../../assets/images/SVG/home-illlustration.svg'

function LandingSection() {
  return (
    <div className='landing-section'>
      <section className='landing-page-tagline' >
        <div className="landing-page-cont">
          <div className='landing-section-main-text-cont'>
            <h1 className='landing-section-main-text' >Manage and control smart spaces</h1>
            <div className="early-access-info-cont">
              <p className='landing-section-secondary-text'>Create, control, assign and manage multiple smart building spaces anywhere in the world using our mobile or web application.</p>
              <div className='landing-page-input-container'>
                <input placeholder='Your email' type="email" name="" id="" />
                <button type="submit">Request early access</button>
              </div>
            </div>
          </div>
          <div className='landing-section-main-image-cont'>
            <img className='landing-section-main-image' src={SmartCityImage} alt="" />
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingSection
