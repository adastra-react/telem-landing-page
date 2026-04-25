import { ChangeEvent, FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import styled, { createGlobalStyle } from "styled-components";
import Wrapper from "../../helpers/Wrapper";
import Logo from "../../assets/images/SVG/logo-outline.svg";
import MainParticles from "../../components/Particles/MainParticles";
import GraphikMedium from "../../assets/fonts/graphik/GraphikMedium.otf";
import InterRegular from "../../assets/fonts/inter/Inter-Regular.ttf";
import PoppinsBold from "../../assets/fonts/Poppins/Poppins-Bold.ttf";

const TOTAL_STEPS = 3;

type ProgressStepProps = {
  $active: boolean;
  $complete: boolean;
};

type SummaryPillProps = {
  $filled: boolean;
};

function EarlyAccess() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validateEmail(value: string) {
    const filter =
      /^\s*[\w+_-]+(\.[\w+_-]+)*@[\w+_-]+\.[\w+_-]+(\.[\w+_-]+)*\s*$/;
    return filter.test(value);
  }

  function validateName(value: string) {
    return value.trim().length > 3;
  }

  function validatePhone(value: string) {
    return value.length === 10;
  }

  function getCurrentFieldValue() {
    if (step === 0) return email;
    if (step === 1) return name;
    return phone;
  }

  function getCurrentFieldLabel() {
    if (step === 0) return "Email address";
    if (step === 1) return "Full name";
    return "Phone number";
  }

  function getCurrentFieldPlaceholder() {
    if (step === 0) return "you@example.com";
    if (step === 1) return "Your full name";
    return "(876) 555-0100";
  }

  function getCurrentFieldType() {
    if (step === 0) return "email";
    if (step === 1) return "text";
    return "tel";
  }

  function getCurrentFieldHelper() {
    if (step === 0) return "We will use this to send product updates.";
    if (step === 1) return "So we know who to follow up with.";
    return "Use a 10-digit number for onboarding outreach.";
  }

  function validateCurrentStep() {
    if (step === 0) {
      if (!validateEmail(email)) {
        setError("Enter a valid email address to continue.");
        return false;
      }
    }

    if (step === 1) {
      if (!validateName(name)) {
        setError("Enter your full name to continue.");
        return false;
      }
    }

    if (step === 2) {
      if (!validatePhone(phone)) {
        setError("Enter a 10-digit phone number.");
        return false;
      }
    }

    setError("");
    return true;
  }

  function handleNext() {
    if (!validateCurrentStep()) {
      return;
    }

    setStep((currentStep) => Math.min(currentStep + 1, TOTAL_STEPS - 1));
  }

  function handleBack() {
    setError("");
    setStep((currentStep) => Math.max(currentStep - 1, 0));
  }

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);
    if (error) setError("");
  }

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value);
    if (error) setError("");
  }

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    const numericPhone = event.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(numericPhone);
    if (error) setError("");
  }

  function handleCurrentFieldChange(event: ChangeEvent<HTMLInputElement>) {
    if (step === 0) {
      handleEmailChange(event);
      return;
    }

    if (step === 1) {
      handleNameChange(event);
      return;
    }

    handlePhoneChange(event);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateCurrentStep()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post("https://submit-form.com/iapMVxvl", {
        email,
        name,
        phone,
      });
      navigate("/success");
    } catch (submitError) {
      setError("Form not submitted. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const currentValue = getCurrentFieldValue();
  const isLastStep = step === TOTAL_STEPS - 1;

  return (
    <Wrapper>
      <EarlyAccessPage>
        <EarlyAccessFonts />
        <MainParticles />

        <EarlyAccessShell>
          <BrandButton type="button" onClick={() => navigate("/")}>
            <img src={Logo} alt="Telem logo" />
            <span>
              <strong>telem</strong>
              <em>Smart stays, simplified</em>
            </span>
          </BrandButton>

          <HeroCard>
            <FormPanel>
              <Eyebrow>Founding access</Eyebrow>
              <HeroTitle>Request early access.</HeroTitle>
              <HeroText>
                Join the waitlist for a cleaner way to run guest access,
                self-check-ins, and daily property operations from one polished
                control hub.
              </HeroText>

              <ProgressRow aria-label="Signup progress">
                {[0, 1, 2].map((item) => (
                  <ProgressStep
                    key={item}
                    $active={item === step}
                    $complete={item < step}
                  >
                    <span>0{item + 1}</span>
                    <strong>
                      {item === 0
                        ? "Contact"
                        : item === 1
                          ? "Identity"
                          : "Follow-up"}
                    </strong>
                  </ProgressStep>
                ))}
              </ProgressRow>

              <FormShell onSubmit={handleSubmit}>
                <FormShellHeader>
                  <div>
                    <strong>{getCurrentFieldLabel()}</strong>
                    <p>{getCurrentFieldHelper()}</p>
                  </div>
                  <StepBadge>
                    Step {step + 1} of {TOTAL_STEPS}
                  </StepBadge>
                </FormShellHeader>

                <StyledLabel htmlFor="early-access-input">
                  {getCurrentFieldLabel()}
                </StyledLabel>
                <StyledInput
                  id="early-access-input"
                  type={getCurrentFieldType()}
                  inputMode={step === 2 ? "numeric" : undefined}
                  placeholder={getCurrentFieldPlaceholder()}
                  value={currentValue}
                  onChange={handleCurrentFieldChange}
                  autoComplete={
                    step === 0 ? "email" : step === 1 ? "name" : "tel"
                  }
                />

                <SummaryRow>
                  <SummaryPill $filled={Boolean(email)}>
                    <span>Email</span>
                    <strong>{email || "Pending"}</strong>
                  </SummaryPill>
                  <SummaryPill $filled={Boolean(name)}>
                    <span>Name</span>
                    <strong>{name || "Pending"}</strong>
                  </SummaryPill>
                  <SummaryPill $filled={Boolean(phone)}>
                    <span>Phone</span>
                    <strong>{phone || "Pending"}</strong>
                  </SummaryPill>
                </SummaryRow>

                {error ? <ErrorText role="alert">{error}</ErrorText> : null}

                <ActionRow>
                  {step > 0 ? (
                    <SecondaryButton type="button" onClick={handleBack}>
                      Back
                    </SecondaryButton>
                  ) : (
                    <GhostButton type="button" onClick={() => navigate("/")}>
                      Cancel
                    </GhostButton>
                  )}

                  {isLastStep ? (
                    <PrimaryButton type="submit" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting..." : "Join waitlist"}
                    </PrimaryButton>
                  ) : (
                    <PrimaryButton type="button" onClick={handleNext}>
                      Continue
                    </PrimaryButton>
                  )}
                </ActionRow>

                <Disclaimer>
                  By requesting early access, you agree to our Terms of Service
                  and Privacy Policy. We will occasionally send product and
                  account-related emails.
                </Disclaimer>
              </FormShell>
            </FormPanel>

            <VisualPanel aria-label="Early access overview">
              <VisualBadge>Priority rollout</VisualBadge>
              <GlowOrb />

              <VisualTop>
                <VisualTitle>What happens after you apply</VisualTitle>
                <VisualText>
                  We review each request, prioritize fit, and follow up with a
                  short onboarding note when your spot is ready.
                </VisualText>
              </VisualTop>

              <VisualStack>
                <VisualCard>
                  <VisualCardNumber>01</VisualCardNumber>
                  <div>
                    <strong>Fast review</strong>
                    <p>We verify your details and confirm rollout timing.</p>
                  </div>
                </VisualCard>
                <VisualCard>
                  <VisualCardNumber>02</VisualCardNumber>
                  <div>
                    <strong>Product fit</strong>
                    <p>Teams managing guest access move to the front fastest.</p>
                  </div>
                </VisualCard>
                <VisualCard>
                  <VisualCardNumber>03</VisualCardNumber>
                  <div>
                    <strong>Direct follow-up</strong>
                    <p>You will receive setup details as soon as access opens.</p>
                  </div>
                </VisualCard>
              </VisualStack>

              <MetricPanel>
                <MetricCard>
                  <strong>3 quick steps</strong>
                  <span>No long application. Just the essentials.</span>
                </MetricCard>
                <MetricCard>
                  <strong>1 dashboard</strong>
                  <span>Guest entry, devices, and operations in one place.</span>
                </MetricCard>
              </MetricPanel>

              <LogoPanel>
                <LogoRing>
                  <LogoImage src={Logo} alt="" />
                </LogoRing>
              </LogoPanel>
            </VisualPanel>
          </HeroCard>
        </EarlyAccessShell>
      </EarlyAccessPage>
    </Wrapper>
  );
}

export default EarlyAccess;

const EarlyAccessFonts = createGlobalStyle`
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

const EarlyAccessPage = styled.main`
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at top left, rgba(53, 173, 216, 0.22), transparent 28%),
    radial-gradient(circle at 82% 14%, rgba(30, 59, 139, 0.34), transparent 24%),
    linear-gradient(180deg, #070b12 0%, #0d1118 38%, #0a0f16 100%);
`;

const EarlyAccessShell = styled.div`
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

const HeroCard = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(360px, 0.88fr);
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

const FormPanel = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  min-width: 0;
  padding: clamp(8px, 1vw, 18px);
`;

const Eyebrow = styled.span`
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

const HeroTitle = styled.h1`
  margin: 0;
  color: #ffffff;
  font-family: "Graphik-web";
  font-size: clamp(48px, 6vw, 78px);
  line-height: 0.96;
  letter-spacing: -0.05em;
  max-width: 700px;
  background: linear-gradient(180deg, #eff7fb 0%, #9ed4e6 58%, #35add8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const HeroText = styled.p`
  margin: 0;
  max-width: 620px;
  color: rgba(240, 248, 255, 0.76);
  font-family: "Inter-Regular";
  font-size: 19px;
  line-height: 1.75;
`;

const ProgressRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const ProgressStep = styled.div<ProgressStepProps>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, $complete }: ProgressStepProps) =>
      $active || $complete
        ? "rgba(53, 173, 216, 0.28)"
        : "rgba(255, 255, 255, 0.08)"};
  background: ${({ $active, $complete }: ProgressStepProps) =>
    $active
      ? "rgba(53, 173, 216, 0.12)"
      : $complete
        ? "rgba(255, 255, 255, 0.06)"
        : "rgba(255, 255, 255, 0.03)"};

  span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 999px;
    background: ${({ $active, $complete }: ProgressStepProps) =>
      $active || $complete ? "rgba(53, 173, 216, 0.16)" : "rgba(255, 255, 255, 0.06)"};
    color: #d0e5ec;
    font-family: "Poppins-Bold";
    font-size: 11px;
  }

  strong {
    color: #ffffff;
    font-family: "Inter-Regular";
    font-size: 14px;
    font-weight: 400;
  }
`;

const FormShell = styled.form`
  width: 100%;
  max-width: 660px;
  padding: 22px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 28px;
  background:
    linear-gradient(180deg, rgba(10, 14, 20, 0.95), rgba(10, 16, 24, 0.84)),
    linear-gradient(120deg, rgba(30, 59, 139, 0.2), rgba(53, 173, 216, 0.1));
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.24);
`;

const FormShellHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 18px;

  strong {
    display: block;
    margin-bottom: 6px;
    color: #ffffff;
    font-family: "Poppins-Bold";
    font-size: 18px;
  }

  p {
    margin: 0;
    color: rgba(255, 255, 255, 0.62);
    font-family: "Inter-Regular";
    font-size: 14px;
    line-height: 1.6;
  }

  @media (max-width: 614px) {
    flex-direction: column;
  }
`;

const StepBadge = styled.span`
  padding: 9px 12px;
  border-radius: 999px;
  background: rgba(53, 173, 216, 0.1);
  color: #d0e5ec;
  font-family: "Inter-Regular";
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const StyledLabel = styled.label`
  display: block;
  margin-bottom: 10px;
  color: rgba(255, 255, 255, 0.72);
  font-family: "Inter-Regular";
  font-size: 13px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

const StyledInput = styled.input`
  width: 100%;
  min-height: 56px;
  padding: 0 18px;
  border: double 1px transparent;
  border-radius: 16px;
  background-color: #0a0a0a;
  background-image: linear-gradient(#0a0a0a, #0a0a0a),
    linear-gradient(to right, rgba(53, 173, 216, 0.6), rgba(30, 59, 139, 0.8));
  background-origin: border-box;
  background-clip: padding-box, border-box;
  color: #ffffff;
  font-family: "Inter-Regular";
  font-size: 15px;

  &:focus {
    outline: none;
    border: double 1px rgba(53, 173, 216, 0.8);
  }

  &::placeholder {
    color: #949292;
  }
`;

const SummaryRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 18px;

  @media (max-width: 614px) {
    grid-template-columns: 1fr;
  }
`;

const SummaryPill = styled.div<SummaryPillProps>`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  border-radius: 18px;
  border: 1px solid
    ${({ $filled }: SummaryPillProps) =>
      $filled ? "rgba(53, 173, 216, 0.2)" : "rgba(255, 255, 255, 0.08)"};
  background: ${({ $filled }: SummaryPillProps) =>
    $filled ? "rgba(53, 173, 216, 0.08)" : "rgba(255, 255, 255, 0.03)"};

  span {
    color: rgba(255, 255, 255, 0.58);
    font-family: "Inter-Regular";
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  strong {
    color: #ffffff;
    font-family: "Inter-Regular";
    font-size: 14px;
    font-weight: 400;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const ErrorText = styled.p`
  margin: 14px 0 0;
  color: #ff9f9f;
  font-family: "Inter-Regular";
  font-size: 14px;
  line-height: 1.6;
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  padding-top: 18px;

  @media (max-width: 614px) {
    flex-direction: column;
  }
`;

const buttonBase = `
  min-width: 170px;
  min-height: 56px;
  padding: 14px 22px;
  border-radius: 16px;
  font-family: "Poppins-Bold";
  font-size: 15px;
  cursor: pointer;
  transition: transform 0.25s ease, background-position 0.8s ease,
    border-color 0.25s ease, background 0.25s ease, opacity 0.25s ease;

  &:hover {
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.7;
    cursor: wait;
  }

  @media (max-width: 614px) {
    width: 100%;
  }
`;

const PrimaryButton = styled.button`
  ${buttonBase}
  border: none;
  background-image: linear-gradient(
    to right,
    #1e3b8b 0%,
    #36add8 51%,
    #1e3b8b 100%
  );
  background-size: 200% auto;
  color: #ffffff;
  box-shadow: 0 16px 40px rgba(30, 59, 139, 0.35);

  &:hover {
    background-position: right center;
  }
`;

const SecondaryButton = styled.button`
  ${buttonBase}
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.03);
  color: #f2f7fb;

  &:hover {
    border-color: rgba(53, 173, 216, 0.35);
    background: rgba(53, 173, 216, 0.08);
  }
`;

const GhostButton = styled.button`
  ${buttonBase}
  min-width: 140px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: transparent;
  color: rgba(255, 255, 255, 0.74);

  &:hover {
    border-color: rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.03);
  }
`;

const Disclaimer = styled.p`
  margin: 18px 0 0;
  color: rgba(255, 255, 255, 0.58);
  font-family: "Inter-Regular";
  font-size: 13px;
  line-height: 1.7;
`;

const VisualPanel = styled.aside`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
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

const VisualBadge = styled.span`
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

const GlowOrb = styled.div`
  position: absolute;
  top: 12%;
  right: -10%;
  width: 260px;
  height: 260px;
  border-radius: 999px;
  background: rgba(53, 173, 216, 0.16);
  filter: blur(80px);
  pointer-events: none;
`;

const VisualTop = styled.div`
  position: relative;
  z-index: 1;
`;

const VisualTitle = styled.h2`
  margin: 0 0 10px;
  color: #ffffff;
  font-family: "Poppins-Bold";
  font-size: clamp(30px, 3vw, 40px);
  line-height: 1.08;

  @media (max-width: 420px) {
    font-size: 28px;
  }
`;

const VisualText = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.68);
  font-family: "Inter-Regular";
  font-size: 16px;
  line-height: 1.8;
  max-width: 480px;
`;

const VisualStack = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const VisualCard = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  align-items: flex-start;
  padding: 16px 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.03);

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

const VisualCardNumber = styled.span`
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
`;

const MetricPanel = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 614px) {
    grid-template-columns: 1fr;
  }
`;

const MetricCard = styled.div`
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

const LogoPanel = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  padding-top: 8px;
`;

const LogoRing = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(180px, 26vw, 280px);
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

  @media (max-width: 420px) {
    width: 180px;
  }
`;

const LogoImage = styled.img`
  position: relative;
  z-index: 1;
  width: 44%;
  height: auto;
  opacity: 0.98;
`;
