import { useNavigate } from "react-router-dom";
import styled, { createGlobalStyle } from "styled-components";
import Wrapper from "../../helpers/Wrapper";
import Logo from "../../assets/images/SVG/logo-outline.svg";
import MainParticles from "../../components/Particles/MainParticles";
import GraphikMedium from "../../assets/fonts/graphik/GraphikMedium.otf";
import InterRegular from "../../assets/fonts/inter/Inter-Regular.ttf";
import PoppinsBold from "../../assets/fonts/Poppins/Poppins-Bold.ttf";

function Success() {
  const navigate = useNavigate();

  return (
    <Wrapper>
      <SuccessPage>
        <SuccessFonts />
        <MainParticles />

        <SuccessShell>
          <BrandButton type="button" onClick={() => navigate("/")}>
            <img src={Logo} alt="Telem logo" />
            <span>
              <strong>telem</strong>
              <em>Smart stays, simplified</em>
            </span>
          </BrandButton>

          <SuccessCard>
            <SuccessContent>
              <SuccessEyebrow>Early access confirmed</SuccessEyebrow>
              <SuccessTitle>You are officially on the list.</SuccessTitle>
              <SuccessText>
                Your request made it through. We will review your details and
                reach out with next steps as soon as a spot opens up.
              </SuccessText>

              <SuccessHighlights>
                <HighlightCard>
                  <strong>24 hours</strong>
                  <span>Typical first follow-up after a submission.</span>
                </HighlightCard>
                <HighlightCard>
                  <strong>1 control hub</strong>
                  <span>Access, devices, and guest operations in one place.</span>
                </HighlightCard>
              </SuccessHighlights>

              <ActionRow>
                <PrimaryButton type="button" onClick={() => navigate("/")}>
                  Back to home
                </PrimaryButton>
                <SecondaryButton
                  type="button"
                  onClick={() => navigate("/early-access")}
                >
                  Submit another request
                </SecondaryButton>
              </ActionRow>
            </SuccessContent>

            <StatusPanel aria-label="Submission status">
              <StatusGlow />
              <StatusBadge>Request received</StatusBadge>

              <StatusIconWrap>
                <StatusIconRing>
                  <StatusIcon src={Logo} alt="" />
                </StatusIconRing>
              </StatusIconWrap>

              <StatusTitle>Next steps queued</StatusTitle>
              <StatusList>
                <StatusItem>
                  <span>01</span>
                  <div>
                    <strong>Submission captured</strong>
                    <p>Your interest has been added to the early-access queue.</p>
                  </div>
                </StatusItem>
                <StatusItem>
                  <span>02</span>
                  <div>
                    <strong>Team review</strong>
                    <p>We check fit, rollout timing, and onboarding readiness.</p>
                  </div>
                </StatusItem>
                <StatusItem>
                  <span>03</span>
                  <div>
                    <strong>Email follow-up</strong>
                    <p>You will hear from us with onboarding details or updates.</p>
                  </div>
                </StatusItem>
              </StatusList>
            </StatusPanel>
          </SuccessCard>
        </SuccessShell>
      </SuccessPage>
    </Wrapper>
  );
}

export default Success;

const SuccessFonts = createGlobalStyle`
  @font-face {
    font-family: "Graphik-web";
    src: url(${GraphikMedium}) format("opentype");
    font-style: normal;
    font-display: auto;
  }

  @font-face {
    font-family: "Inter-Regular";
    src: url(${InterRegular}) format("truetype");
    font-style: normal;
    font-display: auto;
  }

  @font-face {
    font-family: "Poppins-Bold";
    src: url(${PoppinsBold}) format("truetype");
    font-style: normal;
    font-display: auto;
  }
`;

const SuccessPage = styled.main`
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at top left, rgba(53, 173, 216, 0.2), transparent 26%),
    radial-gradient(circle at 82% 18%, rgba(30, 59, 139, 0.34), transparent 24%),
    linear-gradient(180deg, #070b12 0%, #0d1118 38%, #0a0f16 100%);
`;

const SuccessShell = styled.div`
  position: relative;
  z-index: 1;
  width: min(1520px, calc(100% - 24px));
  min-height: 100vh;
  margin: 0 auto;
  padding: 24px 0 48px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 28px;

  @media (max-width: 614px) {
    width: calc(100% - 40px);
    padding-top: 20px;
    padding-bottom: 32px;
  }
`;

const BrandButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 14px;
  width: fit-content;
  padding: 14px 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 22px;
  background: rgba(7, 11, 18, 0.72);
  backdrop-filter: blur(22px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
  cursor: pointer;

  img {
    width: 46px;
    height: 46px;
  }

  span {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  strong {
    color: #ffffff;
    font-family: "Poppins-Bold";
    font-size: 24px;
    line-height: 1;
    font-weight: 700;
  }

  em {
    color: rgba(208, 229, 236, 0.68);
    font-family: "Inter-Regular";
    font-size: 11px;
    font-style: normal;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }
`;

const SuccessCard = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(360px, 0.85fr);
  gap: 32px;
  align-items: stretch;
  flex: 1;
  padding: clamp(24px, 3vw, 38px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 40px;
  background:
    linear-gradient(180deg, rgba(8, 13, 20, 0.96), rgba(10, 15, 24, 0.84)),
    linear-gradient(120deg, rgba(30, 59, 139, 0.14), rgba(53, 173, 216, 0.08));
  box-shadow: 0 40px 120px rgba(0, 0, 0, 0.28);

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 614px) {
    padding: 20px;
    border-radius: 28px;
  }
`;

const SuccessContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  min-width: 0;
  padding: clamp(8px, 1vw, 18px);
`;

const SuccessEyebrow = styled.span`
  display: inline-flex;
  width: fit-content;
  padding: 10px 16px;
  border: 1px solid rgba(53, 173, 216, 0.24);
  border-radius: 999px;
  background: rgba(11, 17, 27, 0.74);
  color: #d0e5ec;
  font-family: "Inter-Regular";
  font-size: 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
`;

const SuccessTitle = styled.h1`
  margin: 0;
  color: #ffffff;
  font-family: "Graphik-web";
  font-size: clamp(46px, 6vw, 76px);
  line-height: 0.97;
  letter-spacing: -0.05em;
  max-width: 680px;
  background: linear-gradient(180deg, #eff7fb 0%, #9ed4e6 58%, #35add8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const SuccessText = styled.p`
  margin: 0;
  max-width: 620px;
  color: rgba(240, 248, 255, 0.76);
  font-family: "Inter-Regular";
  font-size: 19px;
  line-height: 1.75;
`;

const SuccessHighlights = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  max-width: 640px;

  @media (max-width: 614px) {
    grid-template-columns: 1fr;
  }
`;

const HighlightCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 22px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.05),
    rgba(255, 255, 255, 0.02)
  );
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.18);

  strong {
    color: #ffffff;
    font-family: "Poppins-Bold";
    font-size: 20px;
  }

  span {
    color: rgba(255, 255, 255, 0.66);
    font-family: "Inter-Regular";
    font-size: 14px;
    line-height: 1.6;
  }
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  padding-top: 6px;

  @media (max-width: 614px) {
    flex-direction: column;
  }
`;

const PrimaryButton = styled.button`
  min-width: 190px;
  min-height: 56px;
  padding: 14px 22px;
  border-radius: 16px;
  border: none;
  background-image: linear-gradient(
    to right,
    #1e3b8b 0%,
    #36add8 51%,
    #1e3b8b 100%
  );
  background-size: 200% auto;
  color: #ffffff;
  font-family: "Poppins-Bold";
  font-size: 15px;
  transition: background-position 0.8s ease, transform 0.25s ease;
  cursor: pointer;
  box-shadow: 0 16px 40px rgba(30, 59, 139, 0.35);

  &:hover {
    background-position: right center;
    transform: translateY(-1px);
  }

  @media (max-width: 614px) {
    width: 100%;
  }
`;

const SecondaryButton = styled.button`
  min-width: 190px;
  min-height: 56px;
  padding: 14px 22px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.03);
  color: #f2f7fb;
  font-family: "Poppins-Bold";
  font-size: 15px;
  cursor: pointer;
  transition: transform 0.25s ease, border-color 0.25s ease,
    background 0.25s ease;

  &:hover {
    transform: translateY(-1px);
    border-color: rgba(53, 173, 216, 0.35);
    background: rgba(53, 173, 216, 0.08);
  }

  @media (max-width: 614px) {
    width: 100%;
  }
`;

const StatusPanel = styled.aside`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  min-height: 100%;
  padding: clamp(24px, 3vw, 36px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 32px;
  overflow: hidden;
  background:
    radial-gradient(circle at top, rgba(53, 173, 216, 0.16), transparent 38%),
    linear-gradient(180deg, rgba(11, 16, 25, 0.94), rgba(6, 11, 18, 0.86));

  @media (max-width: 614px) {
    padding: 22px;
    border-radius: 26px;
  }
`;

const StatusGlow = styled.div`
  position: absolute;
  inset: auto auto 8% -8%;
  width: 260px;
  height: 260px;
  border-radius: 999px;
  background: rgba(53, 173, 216, 0.16);
  filter: blur(70px);
  pointer-events: none;
`;

const StatusBadge = styled.span`
  position: relative;
  z-index: 1;
  display: inline-flex;
  width: fit-content;
  padding: 10px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #d0e5ec;
  font-family: "Inter-Regular";
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const StatusIconWrap = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  padding: 12px 0 6px;
`;

const StatusIconRing = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(180px, 22vw, 250px);
  aspect-ratio: 1;
  border-radius: 999px;
  background:
    radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.18), transparent 34%),
    linear-gradient(180deg, rgba(53, 173, 216, 0.28), rgba(30, 59, 139, 0.46));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 24px 80px rgba(0, 0, 0, 0.28);

  &::before {
    content: "";
    position: absolute;
    inset: 18px;
    border-radius: inherit;
    background: rgba(7, 11, 18, 0.86);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
`;

const StatusIcon = styled.img`
  position: relative;
  z-index: 1;
  width: 44%;
  height: auto;
  opacity: 0.98;
`;

const StatusTitle = styled.h2`
  position: relative;
  z-index: 1;
  margin: 0;
  color: #ffffff;
  font-family: "Poppins-Bold";
  font-size: clamp(28px, 3vw, 36px);
  line-height: 1.08;

  @media (max-width: 420px) {
    font-size: 26px;
  }
`;

const StatusList = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const StatusItem = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  align-items: flex-start;
  padding: 16px 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.03);

  span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 999px;
    background: rgba(53, 173, 216, 0.12);
    color: #d0e5ec;
    font-family: "Poppins-Bold";
    font-size: 12px;
    letter-spacing: 0.08em;
  }

  strong {
    display: block;
    margin-bottom: 6px;
    color: #ffffff;
    font-family: "Poppins-Bold";
    font-size: 16px;
  }

  p {
    margin: 0;
    color: rgba(255, 255, 255, 0.66);
    font-family: "Inter-Regular";
    font-size: 14px;
    line-height: 1.6;
  }
`;
