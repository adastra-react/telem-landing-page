import React from "react";
import Header from "../../components/Header/Header";
import "./HomePage.css";
import LandingSection from "../../components/LandingSection/LandingSection";
import Jumbotron from "../../components/Jumbrotron/Jumbotron";
import MainParticles from "../../components/Particles/MainParticles";
import ThreeSection from "../../components/ThreeSection/ThreeSection";
import CasesSection from "../../components/CasesSection/CasesSection";
import Footer from "../../components/Footer/Footer";
import ParallaxSections from "../../components/ParallaxSection/ParallaxSections";
import InitialLoader from '../../components/animations/InitialLoader'
import { useLoading } from "../../Context/LoadingContext";
import styled from "styled-components";

const LoaderContainer = styled.div`
  width: 100%;
  height: 100vh;
  position: fixed;
  z-index: 1000;
  display: ${props => props.loading ? 'block' : 'none'};
`

const HomeContainer = styled.div`
  display: ${props => props.loading ? 'none' : 'block'};
`

function HomePage() {
  const { loading } = useLoading();


  console.log(loading)

  return (
    <div>
    <LoaderContainer loading={loading} >
      <InitialLoader />
    </LoaderContainer>
    <HomeContainer
      className="home-page"
      loading={loading}
     >
      <Header />
      <LandingSection />
      <Jumbotron />
      <ParallaxSections />
      {/* <ThreeSection/> */}
      <CasesSection />
      <Footer />
      <MainParticles />
    </HomeContainer>
    </div>
  );
}

export default HomePage;
