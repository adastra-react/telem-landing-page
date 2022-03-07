import React from 'react';
import './LandingSection.css';
import SmartCityImage from '../../assets/images/SVG/home-illlustration.svg'

function LandingSection() {
  return (
    <div>
      <section className='landing-page-tagline' >
        <div className="landing-page-cont">
          <div className='landing-section-main-text-cont'>
            <h1 className='landing-section-main-text' >The platform for local-first software</h1>
            <div className="early-access-info-cont">
              <p className='landing-section-secondary-text'>Don’t write real-time APIs. Move your database to the browser. Homebase keeps local data in sync so you can build fast and collaborative React apps.</p>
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
