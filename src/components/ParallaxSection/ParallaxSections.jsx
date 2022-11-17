import { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useParallax, useParallaxController, Parallax } from 'react-scroll-parallax';
import IphoneMockup1 from '../../assets/Mockups/iPhone 13 Pro Max_iphone13promaxgold_portrait.png';
import IphoneMockup2 from '../../assets/Mockups/iPhone 13 Pro Max-1_iphone13promaxgold_portrait.png';
import IphoneMockup3 from '../../assets/Mockups/iPhone 13 Pro Max-devices_iphone13promaxgold_portrait.png';
import DashMock1 from '../../assets/Mockups/Houses-1.png';
import DashMock2 from '../../assets/Mockups/Houses.png';
import DashImg from '../../assets/images/dashboard/dash_houses.png';
import GlobalStyle from '../../helpers/Fonts';

const ParallaxSection = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
`;

const InnerParallaxSection = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    /* align-items: center; */
    /* background-color: #F5F5F5; */
    /* height: 179vh; */
    margin: 0;
    padding: 0;
    width: 100%;
    max-width: 1303px;
`;

////////////////////////////////////////////
////       Left Parallax Section       /////
////////////////////////////////////////////
const InnerParallaxSectionContainer = styled.div`
  /* 
    Note: The ImageSection needs to have a larger height value than
    InnerParallaxSectionLeft
   */
  display: flex;
  height: 100vh;
  padding-top: 0px;
  width: 100%;
  top: 0; 
  /* transition: top 0.3s ease-in-out; */
  @media(max-height: 1120px) {
    padding-top: 120px;
  }
`

const TextSection = styled.div`
  height: 100%;
  width: 100%;
  overflow-wrap: break-word;
  padding-right: 70px;
  /* border-bottom: 1px solid black; */
  /* background-color: blue; */
`;

const Text = styled.p`
  font-size:  ${props => props.size || '16px'};
  font-weight: ${props => props.weight || '400'};
  color: ${props => props.color || '#fff'};
  font-family: ${props => props.font || 'Poppins'};
  margin-bottom: ${props => props.marginBottom || '0px'};
  letter-spacing: ${props => props.letterSpacing || '0px'};
`
////////////////////////////////////////////
////       Left Parallax Section       /////
////////////////////////////////////////////


////////////////////////////////////////////
////      Right Parallax Section       /////
////////////////////////////////////////////

const ImageSection = styled.div`
 /* 
    Note: The ImageSection needs to have a larger height value than
    InnerParallaxSectionLeft
   */
  /* scroll-snap-type: y mandatory; */
  width: 100%;
  /* height: 153vh; */
  /* margin-top: 20px; */
  /* background-color: green; */
  position: relative;

  > div{
    scroll-snap-align: start;
  }

  @media(max-height: 1120px) {
    height: 200vh;
  }
`

const Image = styled.img`
  width: ${props => props.width || '100%'};
  top: ${props => props.top || '0'};
  right: ${props => props.right || '0'};
  z-index: ${props => props.zIndex || '0'};
  position: absolute;
  margin: 0;
  padding: 0;
`
////////////////////////////////////////////
////      Right Parallax Section       /////
////////////////////////////////////////////

function ParallaxSections() {
  const { ref: ImgRef1 } = useParallax({ speed: 40 });
  const { ref: ImgRef2 } = useParallax({ speed: 10 });
  const { ref: ImgRef3 } = useParallax({ speed: 50 });
  const { ref: ImgRef4 } = useParallax({ speed: 30 });
  const { ref: ImgRef5 } = useParallax({ speed: 50 });
  const { red: ScrollPosition } = useRef(0);
  
  const parallaxController = useParallaxController();

  const [replay, setReplay] = useState(true);
  // Placeholder text data, as if from API
  const placeholderText = [
    { type: "heading1", text: "Framer Motion" },
    {
      type: "heading2",
      text: "Animating responsive text!"
    }
  ];

  const container = {
    visible: {
      transition: {
        staggerChildren: 0.025
      }
    }
  };

  // Quick and dirt for the example
  const handleReplay = () => {
    setReplay(!replay);
    setTimeout(() => {
      setReplay(true);
    }, 600);
  };

  return (
    <ParallaxSection>
      <GlobalStyle />
        <InnerParallaxSection>
          <InnerParallaxSectionContainer>
            <TextSection>
              <Text
                marginBottom="200px"
                size="40px"
                font="Poppins Bold"
              >
                01
              </Text>
              <Text
                size="48px"
                weight="700"
                color="#fff"
                marginBottom="30px"
                font="Poppins Bold"
              >
                Mobile App
              </Text>
              <Text
                size="20px"
                font="Poppins SemiBold"
                marginBottom="10px"
                letterSpacing="-0.5px"
              >
                Telem mobile app<span style={{margin:"0 7px"}} > • </span>Multi space access
              </Text>
              <Text
                size="20px"
                font="Poppins Regular"
                marginBottom="230px"
              >
                Securely connects with Telem management dashboard to easily manage devices
              </Text>
              <Text 
                size="27px"
                font="Poppins Bold"
              >
                IOS & ANDROID
              </Text>
            </TextSection>
            <ImageSection>
              <Image 
                width={"350px"} 
                right={"0px"}
                top={"80px"}
                zIndex={"1"}
                ref={ImgRef1} 
                src={IphoneMockup1} 
                alt="" 
                onLoad={() => parallaxController.update()}
              />

              <Image 
                width={"330px"} 
                right={"280px"}
                top={"130px"}
                zIndex={"5"}
                ref={ImgRef2} 
                src={IphoneMockup2} 
                alt="" 
                onLoad={() => parallaxController.update()}
              />

              <Image 
                width={"270px"} 
                right={"200px"}
                top={"450px"}
                zIndex={"10"}
                ref={ImgRef3} 
                src={IphoneMockup3} 
                alt="" 
                onLoad={() => parallaxController.update()}
              />
            </ImageSection>
          </InnerParallaxSectionContainer>
          <InnerParallaxSectionContainer>
             <TextSection>
              <Text
                marginBottom="200px"
                size="40px"
                font="Poppins Bold"
              >
                02
              </Text>
              <Text
                size="48px"
                weight="700"
                color="#fff"
                marginBottom="30px"
                font="Poppins Bold"
              >
                Dashboard
              </Text>
              <Text
                size="20px"
                font="Poppins SemiBold"
                marginBottom="10px"
                letterSpacing="-0.5px"
              >
                Telem web dashboard<span style={{margin:"0 7px"}} > • </span>Multi space monitoring
              </Text>
              <Text
                size="20px"
                font="Poppins Regular"
                marginBottom="230px"
              >
                Telem management dashboard to easily manage all devices
              </Text>
              <Text 
                size="27px"
                font="Poppins Bold"
              >
                WEB
              </Text>
            </TextSection>
            <ImageSection>
              <Image 
                width={"500px"}
                right={"0px"}
                top={"100px"}
                zIndex={"10"}
                ref={ImgRef4} 
                src={DashMock1} 
                alt="" 
                onLoad={() => parallaxController.update()}
              /> 

              <Image 
                width={"700px"} 
                right={"-290px"}
                top={"300px"}
                zIndex={"10"}
                ref={ImgRef5} 
                src={DashMock2} 
                alt="" 
                onLoad={() => parallaxController.update()}
              />
            </ImageSection>
          </InnerParallaxSectionContainer>
        </InnerParallaxSection>
    </ParallaxSection>
  )
}

export default ParallaxSections