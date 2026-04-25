import styled from "styled-components";
import HomeIcon from "../../assets/icons/Home.svg";
import Flow from "../../assets/icons/Flow.svg";
import GroupeIcon from "../../assets/icons/Group.svg";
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

const Intro = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 24px;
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
  line-height: 1.06;
`;

const IntroText = styled.p`
  max-width: 420px;
  margin: 0;
  color: rgba(255, 255, 255, 0.68);
  font-family: "Poppins Regular";
  font-size: 16px;
  line-height: 1.8;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 280px;
  padding: 28px;
  border-radius: 30px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: ${(props) =>
    props.$muted
      ? "linear-gradient(180deg, rgba(20, 20, 20, 0.94), rgba(16, 16, 16, 0.82))"
      : "linear-gradient(180deg, rgba(11, 16, 24, 0.96), rgba(10, 15, 24, 0.84))"};
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.22);
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at top right, rgba(53, 173, 216, 0.15), transparent 36%);
    pointer-events: none;
  }

  @media (max-width: 614px) {
    min-height: 0;
    padding: 22px;
    border-radius: 24px;
  }
`;

const CardIndex = styled.span`
  color: rgba(53, 173, 216, 0.9);
  font-family: "Poppins Medium";
  font-size: 13px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const CardIcon = styled.img`
  width: 56px;
  height: 56px;

  @media (max-width: 614px) {
    width: 50px;
    height: 50px;
  }
`;

const CardTitle = styled.h3`
  margin: 0;
  color: #ffffff;
  font-family: "Poppins Bold";
  font-size: 24px;

  @media (max-width: 614px) {
    font-size: 22px;
  }
`;

const CardText = styled.p`
  margin: 0;
  color: ${(props) =>
    props.$muted ? "rgba(255, 255, 255, 0.48)" : "rgba(255, 255, 255, 0.68)"};
  font-family: "Poppins Regular";
  font-size: 16px;
  line-height: 1.8;

  @media (max-width: 614px) {
    font-size: 15px;
    line-height: 1.7;
  }
`;

const useCases = [
  {
    index: "01",
    title: "Property management",
    text: "Manage Airbnb properties from the dashboard with a clearer operational overview.",
    icon: HomeIcon,
  },
  {
    index: "02",
    title: "Self check-in",
    text: "Create fully managed self check-in experiences that feel smooth for every guest.",
    icon: GroupeIcon,
  },
  {
    index: "03",
    title: "Workflows",
    text: "Automated workflows are on the roadmap and staged to expand what operators can coordinate.",
    icon: Flow,
    muted: true,
  },
];

function CasesSection() {
  return (
    <Section id="use-cases">
      <GlobalStyle />
      <Shell>
        <Intro>
          <div>
            <IntroLabel>Use cases</IntroLabel>
            <IntroTitle>Built for hosts, operators, and every stay in between.</IntroTitle>
          </div>
          <IntroText>
            These cards now read like product capabilities instead of simple callouts,
            which helps the landing page feel more current and more deliberate.
          </IntroText>
        </Intro>

        <Grid>
          {useCases.map((useCase) => (
            <Card key={useCase.index} $muted={useCase.muted}>
              <CardIndex>{useCase.index}</CardIndex>
              <CardIcon src={useCase.icon} alt="" />
              <CardTitle>{useCase.title}</CardTitle>
              <CardText $muted={useCase.muted}>{useCase.text}</CardText>
            </Card>
          ))}
        </Grid>
      </Shell>
    </Section>
  );
}

export default CasesSection;
