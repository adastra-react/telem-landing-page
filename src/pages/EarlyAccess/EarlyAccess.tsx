import React from "react";
import { useNavigate } from "react-router-dom";

import styled from "styled-components";
import Wrapper from "../../helpers/Wrapper";
import Logo from "../../assets/images/SVG/logo-outline.svg";
import MediaQuery, { useMediaQuery } from "react-responsive";

function EarlyAccess() {
  const navigate = useNavigate();
  const isPortrait = useMediaQuery({ query: "(orientation: portrait)" });
  return (
    <Wrapper>
      <Container>
        <EarlyAccessContainerLeft>
          <h1>
            Request <br />
            early access{" "}
          </h1>
          <p className="telem__slogan">Data should be local-first.</p>
          <div className="input__wrap">
            <input
              className="email__input"
              type="email"
              placeholder="Your email..."
              required
            />
            <button type="submit" onClick={() => navigate("/Early-Access")}>
              Request early access
            </button>
          </div>
          <div className="disclaimer">
            <p>
              By clicking "Request early access", you agree to or{" "}
              <u>Terms of Service</u> and <u>Privacy Policy</u>. We'll
              occasionally send you account related emails.
            </p>
          </div>
        </EarlyAccessContainerLeft>
        <MediaQuery minWidth={375}>
          {!isPortrait && (
            <EarlyAccessContainerRight>
              <section>
                <img
                  className="logo-img"
                  src={Logo}
                  onClick={() => navigate("/")}
                />
                <p>Telem</p>
              </section>
            </EarlyAccessContainerRight>
          )}
        </MediaQuery>
      </Container>
    </Wrapper>
  );
}

export default EarlyAccess;

const EarlyAccessContainerLeft = styled.div`
  display: flex;
  color: white;
  background-color: #171717;
  width: 500px;
  height: 100vh;
  align-items: left;
  flex-direction: column;
  justify-content: center;

  > .input__wrap {
    display: flex;
    flex-direction: column;
    align-items: left;
    justify-content: space-around;
    align-items: center;
  }

  h1 {
    font-size: 52px;
    margin-bottom: 100px;
    margin-left: 70px;
    align-items: center;
  }

  .telem__slogan {
    font-size: 18px;
    margin-left: 70px;
  }

  > .input__wrap > button {
    font-weight: 700;
    width: 360px;
    border-radius: 12px;
    background-color: #35add8;
    letter-spacing: -0.02em;
    border: 0px;
    transition: background-color 0.2s ease-out 0s;
    display: inline-block;
    font-size: 15px;
    line-height: 24px;
    padding: 12px 24px;
    align-items: left;
    justify-content: left;
    cursor: pointer;
  }

  > .input__wrap > .email__input {
    margin: 10px;
    font-weight: 700;
    width: 310px;
    outline: none;
    border-radius: 12px;
    letter-spacing: -0.02em;
    border: 0px;
    transition: background-color 0.2s ease-out 0s;
    display: inline-block;
    font-size: 15px;
    line-height: 24px;
    padding: 12px 24px;
    align-items: left;
    cursor: pointer;
  }
  > .disclaimer {
    align-items: flex-end;
    padding-top: 50px;
    margin: 50px;
    margin-left: 70px;
    align-items: left;
    justify-content: center;
  }
`;

const EarlyAccessContainerRight = styled.div`
  flex: 1;
  align-self: stretch;
  display: flex;

  > section {
    flex: 1;
    align-self: stretch;

    width: 100%;
  }

  > section > img {
    display: flex;
    margin: 25px;
    cursor: pointer;
  }

  > section > p {
    margin-left: 20px;
    font-size: 24px;
    color: white;
  }
`;

const Container = styled.div`
  display: flex;
`;
