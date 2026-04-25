import styled from "styled-components";
import NotePad from "../../assets/icons/note-board.svg";
import SelectPlanIcon from "../../assets/icons/select-plan.svg";
import ManagementIcon from "../../assets/icons/management.svg";
import GlobalStyle from "../../helpers/Fonts";

const Section = styled.section`
  display: grid;
  place-items: center;
  width: 100%;
  padding: 60px 20px 0;
  box-sizing: border-box;

  @media (max-width: 614px) {
    padding: 84px 20px 0;
  }
`;

const Shell = styled.div`
  width: 100%;
  max-width: 1520px;
  padding: 36px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 36px;
  background: linear-gradient(180deg, rgba(9, 14, 22, 0.96), rgba(11, 16, 24, 0.86));
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.22);

  @media (max-width: 768px) {
    padding: 24px;
    border-radius: 28px;
  }
`;

const Intro = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;

  @media (max-width: 900px) {
    flex-direction: column;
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
  line-height: 1.05;
`;

const IntroText = styled.p`
  max-width: 420px;
  margin: 0;
  color: rgba(255, 255, 255, 0.68);
  font-family: "Poppins Regular";
  font-size: 16px;
  line-height: 1.8;
`;

const StepGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const StepCard = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 280px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 28px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.02));
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at top right, rgba(53, 173, 216, 0.18), transparent 38%);
    pointer-events: none;
  }

  @media (max-width: 614px) {
    min-height: 0;
    padding: 22px;
    border-radius: 24px;
  }
`;

const StepNumber = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(30, 59, 139, 0.9), rgba(53, 173, 216, 0.9));
  color: #ffffff;
  font-family: "Poppins Bold";
  font-size: 15px;
`;

const StepIcon = styled.img`
  width: 64px;
  height: 64px;

  @media (max-width: 614px) {
    width: 56px;
    height: 56px;
  }
`;

const StepTitle = styled.h3`
  margin: 0;
  color: #ffffff;
  font-family: "Poppins Bold";
  font-size: 24px;

  @media (max-width: 614px) {
    font-size: 22px;
  }
`;

const StepText = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.68);
  font-family: "Poppins Regular";
  font-size: 16px;
  line-height: 1.8;

  @media (max-width: 614px) {
    font-size: 15px;
    line-height: 1.7;
  }
`;

const steps = [
  {
    icon: NotePad,
    number: "01",
    title: "Sign up",
    text: "Create your account and tell us how your short-term rental operation works today.",
  },
  {
    icon: SelectPlanIcon,
    number: "02",
    title: "Select a plan",
    text: "Choose the setup that fits your portfolio and schedule installation with confidence.",
  },
  {
    icon: ManagementIcon,
    number: "03",
    title: "Start managing",
    text: "Launch smart access, coordinate guest flows, and monitor every space from Telem.",
  },
];

function Jumbotron() {
  return (
    <Section id="how-it-works">
      <GlobalStyle />
      <Shell>
        <Intro>
          <div>
            <IntroLabel>How it works</IntroLabel>
            <IntroTitle>From onboarding to guest-ready in three steps.</IntroTitle>
          </div>
          <IntroText>
            The product journey now reads as a product story instead of a loose
            icon row, while keeping your original content and brand colors.
          </IntroText>
        </Intro>

        <StepGrid>
          {steps.map((step) => (
            <StepCard key={step.number}>
              <StepNumber>{step.number}</StepNumber>
              <StepIcon src={step.icon} alt="" />
              <StepTitle>{step.title}</StepTitle>
              <StepText>{step.text}</StepText>
            </StepCard>
          ))}
        </StepGrid>
      </Shell>
    </Section>
  );
}

export default Jumbotron;
