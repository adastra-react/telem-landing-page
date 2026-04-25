import React from "react";
import Header from "../../components/Header/Header";
import "./HomePage.css";
import LandingSection from "../../components/LandingSection/LandingSection";
import Jumbotron from "../../components/Jumbrotron/Jumbotron";
import MainParticles from "../../components/Particles/MainParticles";
import CasesSection from "../../components/CasesSection/CasesSection";
import Footer from "../../components/Footer/Footer";
import ParallaxSections from "../../components/ParallaxSection/ParallaxSections";

function HomePage() {
  return (
    <main className="home-page">
      <MainParticles />
      <div className="home-page__content">
        <Header />
        <LandingSection />
        <Jumbotron />
        <ParallaxSections />
        <CasesSection />
        <Footer />
      </div>
    </main>
  );
}

export default HomePage;
