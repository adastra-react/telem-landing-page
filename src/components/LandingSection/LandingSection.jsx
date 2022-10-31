import React, { Suspense } from 'react';
import './LandingSection.css';
import SmartCityImage from '../../assets/images/SVG/home-illlustration.svg'
import SplineScene from '../../assets/Spline/scene.splinecode'

// import Spline from '@splinetool/react-spline';
const Spline = React.lazy(() => import('@splinetool/react-spline'));

function LandingSection() {
  return (
    <div className='landing-section'>
      <section className='landing-page-tagline' >
        <div className="landing-page-cont">
          <div className='landing-section-main-text-cont'>
            <h1 className='landing-section-main-text' >Take Control of Your Airbnb business</h1>
            <div className="early-access-info-cont">
              <p className='landing-section-secondary-text'>Take care of self-check-ins and smart airbnb management while guess focuses on relaxing</p>
              <div className='landing-page-input-container'>
                <input placeholder='Your email' type="email" name="" id="" />
                <button type="submit">Request early access</button>
              </div>
            </div>
          </div>
          {/* <div className='landing-section-main-image-cont'>
            <img className='landing-section-main-image' src={SmartCityImage} alt="" />
          </div> */}
          {/* <div className='spline-wrapper'> */}
          <Suspense fallback={<div style={{ color: 'white' }}>Loading...</div>}>
            <Spline className='spline' scene={SplineScene} />
          </Suspense>
            
          {/* </div> */}
        </div>
      </section>
    </div>
  )
}

export default LandingSection
