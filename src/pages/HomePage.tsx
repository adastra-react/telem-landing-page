import React from 'react';
import Header from '../components/Header/Header';
import './pageStyles/HomePage.css';
import LandingSection from '../components/LandingSection/LandingSection';
import Jumbotron from '../components/Jumbrotron/Jumbotron';
import MainParticles from '../components/Particles/MainParticles';

function HomePage() {
  return (
    <div className='home-page'>
      <Header />
      <LandingSection />
      <Jumbotron />
      <MainParticles />
    </div>
  )
}

export default HomePage