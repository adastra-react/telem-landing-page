import React from 'react';
import Header from '../components/Header/Header';
import './pageStyles/HomePage.css';
import LandingSection from '../components/LandingSection/LandingSection';
import Jumbotron from '../components/Jumbrotron/Jumbotron';

function HomePage() {
  return (
    <div>
      <Header />
      <LandingSection />
      <Jumbotron />
    </div>
  )
}

export default HomePage