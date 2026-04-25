import styled from "styled-components";
import IphoneMockup1 from "../../assets/Mockups/iPhone 13 Pro Max_iphone13promaxgold_portrait.png";
import IphoneMockup3 from "../../assets/Mockups/iPhone 13 Pro Max-devices_iphone13promaxgold_portrait.png";
import DashMock1 from "../../assets/Mockups/Houses-1.png";
import DashMock2 from "../../assets/Mockups/Houses.png";
import GlobalStyle from "../../helpers/Fonts";

const Section = styled.section`
  display: grid;
  place-items: center;
  width: 100%;
  padding: 110px 20px 0;
  box-sizing: border-box;

  @media (max-width: 614px) {
    padding-top: 84px;
  }
`;

const Shell = styled.div`
  width: 100%;
  max-width: 1520px;
`;

const SectionIntro = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 28px;
  align-items: flex-end;
  margin-bottom: 34px;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const IntroLabel = styled.span`
  display: inline-flex;
  width: fit-content;
  padding: 10px 14px;
  border-radius: 999px;
  background: rgba(53, 173, 216, 0.1);
  color: #d0e5ec;
  font-family: "Poppins Medium";
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const IntroTitle = styled.h2`
  margin: 16px 0 0;
  color: #ffffff;
  font-family: "Poppins Bold";
  font-size: clamp(34px, 4.6vw, 52px);
  line-height: 1.04;
  max-width: 720px;
`;

const IntroText = styled.p`
  max-width: 420px;
  margin: 0;
  color: rgba(255, 255, 255, 0.68);
  font-family: "Poppins Regular";
  font-size: 16px;
  line-height: 1.8;
`;

const FeatureStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const FeatureCard = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 32px;
  align-items: center;
  padding: 34px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 36px;
  background: linear-gradient(180deg, rgba(8, 13, 20, 0.96), rgba(10, 15, 24, 0.84));
  box-shadow: 0 32px 90px rgba(0, 0, 0, 0.22);

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 768px) {
    padding: 22px;
    border-radius: 28px;
  }
`;

const FeatureContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const FeatureLabel = styled.span`
  color: rgba(53, 173, 216, 0.92);
  font-family: "Poppins Medium";
  font-size: 13px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const FeatureTitle = styled.h3`
  margin: 0;
  color: #ffffff;
  font-family: "Poppins Bold";
  font-size: clamp(28px, 4vw, 42px);
  line-height: 1.08;
`;

const FeatureMeta = styled.p`
  margin: 0;
  color: #d0e5ec;
  font-family: "Poppins SemiBold";
  font-size: 18px;
`;

const FeatureText = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.68);
  font-family: "Poppins Regular";
  font-size: 16px;
  line-height: 1.85;
`;

const FeatureList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const FeaturePill = styled.span`
  padding: 10px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.07);
  color: #ffffff;
  font-family: "Poppins Regular";
  font-size: 14px;
`;

const FeatureVisual = styled.div`
  position: relative;
  min-height: 500px;
  border-radius: 32px;
  overflow: hidden;
  background:
    radial-gradient(circle at top, rgba(53, 173, 216, 0.18), transparent 40%),
    linear-gradient(180deg, rgba(11, 16, 25, 0.9), rgba(6, 11, 18, 0.84));

  @media (max-width: 614px) {
    min-height: 360px;
  }

  @media (max-width: 420px) {
    min-height: 320px;
    border-radius: 26px;
  }
`;

const PhoneFrame = styled.div`
  position: absolute;
  inset: 24px 28px 20px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: clamp(18px, 4vw, 42px);
  z-index: 1;

  @media (max-width: 420px) {
    inset: 20px 18px 18px;
    gap: 18px;
  }
`;

const PhoneImage = styled.img`
  position: relative;
  width: min(42%, 210px);
  max-height: 100%;
  object-fit: contain;
  z-index: ${(props) => props.$layer || 1};
  transform: ${(props) =>
    props.$variant === "front"
      ? "translateY(8px)"
      : "translateY(-10px)"};

  @media (max-width: 614px) {
    width: min(44%, 170px);
  }

  @media (max-width: 420px) {
    width: min(45%, 142px);
  }
`;

const DashboardFrame = styled.div`
  position: absolute;
  inset: 18px 22px 20px;
  z-index: 1;

  @media (max-width: 420px) {
    inset: 18px 16px 18px;
  }
`;

const DashboardImage = styled.img`
  position: absolute;
  width: ${(props) =>
    props.$variant === "front" ? "min(72%, 420px)" : "min(66%, 390px)"};
  border-radius: 22px;
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.24);
  ${(props) =>
    props.$variant === "front"
      ? `
        left: 6%;
        bottom: 10px;
        z-index: 2;
      `
      : `
        right: 4%;
        top: 56px;
        z-index: 1;
      `}

  @media (max-width: 614px) {
    width: ${(props) =>
      props.$variant === "front" ? "74%" : "68%"};
    ${(props) =>
      props.$variant === "front"
        ? `
          left: 4%;
          bottom: 6px;
        `
        : `
          right: 2%;
          top: 50px;
        `}
  }

  @media (max-width: 420px) {
    width: ${(props) =>
      props.$variant === "front" ? "82%" : "76%"};
    ${(props) =>
      props.$variant === "front"
        ? `
          left: 2%;
          bottom: 4px;
        `
        : `
          right: -1%;
          top: 52px;
        `}
  }
`;

const FloatingBadge = styled.div`
  position: absolute;
  z-index: 5;
  padding: 12px 14px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(7, 11, 18, 0.78);
  color: #ffffff;
  font-family: "Poppins Regular";
  font-size: 13px;
  backdrop-filter: blur(14px);

  @media (max-width: 614px) {
    padding: 10px 12px;
    font-size: 12px;
  }

  @media (max-width: 420px) {
    padding: 9px 11px;
    border-radius: 14px;
    font-size: 11px;
    max-width: 140px;
  }
`;

function ParallaxSections() {
  return (
    <Section>
      <GlobalStyle />
      <Shell>
        <SectionIntro>
          <div>
            <IntroLabel>Platform experience</IntroLabel>
            <IntroTitle>
              A mobile-first guest journey backed by a confident operations hub.
            </IntroTitle>
          </div>
          <IntroText>
            The product sections now feel like premium product callouts while
            still using your existing device renders, palette, and art direction.
          </IntroText>
        </SectionIntro>

        <FeatureStack>
          <FeatureCard>
            <FeatureContent>
              <FeatureLabel>Mobile app</FeatureLabel>
              <FeatureTitle>Give guests a smoother arrival from the first tap.</FeatureTitle>
              <FeatureMeta>Telem mobile app • Multi-space access</FeatureMeta>
              <FeatureText>
                A cleaner, guided mobile experience gives guests quick access to
                entry details while keeping hosts in control behind the scenes.
              </FeatureText>
              <FeatureList>
                <FeaturePill>Self check-in</FeaturePill>
                <FeaturePill>Access credentials</FeaturePill>
                <FeaturePill>Guest guidance</FeaturePill>
              </FeatureList>
            </FeatureContent>

            <FeatureVisual>
              <FloatingBadge style={{ top: 24, right: 24 }}>Mobile access live</FloatingBadge>
              <FloatingBadge style={{ bottom: 22, left: 20 }}>Guest flow secured</FloatingBadge>
              <PhoneFrame>
                <PhoneImage
                  src={IphoneMockup3}
                  alt=""
                  $variant="front"
                  $layer={2}
                />
                <PhoneImage
                  src={IphoneMockup1}
                  alt=""
                  $variant="back"
                  $layer={1}
                />
              </PhoneFrame>
            </FeatureVisual>
          </FeatureCard>

          <FeatureCard>
            <FeatureContent>
              <FeatureLabel>Dashboard</FeatureLabel>
              <FeatureTitle>Monitor every property from a calmer control layer.</FeatureTitle>
              <FeatureMeta>Telem web dashboard • Multi-space monitoring</FeatureMeta>
              <FeatureText>
                Hosts and operators can keep an eye on devices, spaces, and
                access events in a dashboard designed to reduce friction and
                make decisions faster.
              </FeatureText>
              <FeatureList>
                <FeaturePill>Portfolio overview</FeaturePill>
                <FeaturePill>Device monitoring</FeaturePill>
                <FeaturePill>Operational clarity</FeaturePill>
              </FeatureList>
            </FeatureContent>

            <FeatureVisual>
              <FloatingBadge style={{ top: 20, left: 20 }}>Real-time monitoring</FloatingBadge>
              <DashboardFrame>
                <DashboardImage
                  src={DashMock1}
                  alt=""
                  $variant="front"
                />
                <DashboardImage
                  src={DashMock2}
                  alt=""
                  $variant="back"
                />
              </DashboardFrame>
            </FeatureVisual>
          </FeatureCard>
        </FeatureStack>
      </Shell>
    </Section>
  );
}

export default ParallaxSections;
