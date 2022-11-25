import { useState } from "react";
import { useNavigate } from "react-router-dom";

import styled from "styled-components";
import Wrapper from "../../helpers/Wrapper";
import Logo from "../../assets/images/SVG/logo-outline.svg";
import MediaQuery, { useMediaQuery } from "react-responsive";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import { SwiperButtonNext } from "../../components/button/SwiperButton";

function EarlyAccess() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();
  const isPortrait = useMediaQuery({
    query: "(orientation: portrait)",
  });
  const isTabletOrMobile = useMediaQuery({ maxWidth: 1224 });
  const swiper = useSwiper();

  function submit() {
    console.log(email, name, phone);
  }
  return (
    <Wrapper>
      <Container>
        <EarlyAccessContainerLeft>
          <EarlyAccessLeft>
            <EarlyAccessLeftTop>
              <section>
                <img
                  style={{ textAlign: "center" }}
                  className="logo-img top-img"
                  src={Logo}
                  onClick={() => navigate("/")}
                />
              </section>
              <div className="early_access_container">
                {!isPortrait && (
                  <h1>
                    Request <br />
                    early access{" "}
                  </h1>
                )}
                {isPortrait && (
                  <h1 style={{ textAlign: "center" }}>
                    Request <br />
                    early access{" "}
                  </h1>
                )}

                {isPortrait && (
                  <p style={{ textAlign: "center" }} className="telem__slogan">
                    Data should be local-first.
                  </p>
                )}
                {!isPortrait && (
                  <p className="telem__slogan">Data should be local-first.</p>
                )}

                <div className="swiper_container">
                  <Swiper
                    spaceBetween={50}
                    slidesPerView={1}
                    onSlideChange={() => console.log("slide change")}
                    onSwiper={(swiper) => console.log(swiper)}
                    preventInteractionOnTransition={true}
                  >
                    <SwiperSlide>
                      {" "}
                      <div className="input__wrap">
                        <input
                          className="email__input"
                          type="email"
                          placeholder="Your email..."
                          onChange={(e) => {
                            setEmail(e.target.value);
                          }}
                          required
                        />
                        <SwiperButtonNext text="Request Early Access" />
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      {" "}
                      <div className="input__wrap">
                        <input
                          className="email__input"
                          type="text"
                          placeholder="Your Full Name..."
                          onChange={(e) => {
                            setName(e.target.value);
                          }}
                          required
                        />
                        <SwiperButtonNext text="Next" />
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      {" "}
                      <div className="input__wrap">
                        <input
                          className="email__input"
                          type="tel"
                          placeholder="Your Phone Number..."
                          onChange={(e) => {
                            setPhone(e.target.value);
                          }}
                          required
                        />
                        <button onClick={() => submit()}>Submit</button>
                      </div>
                    </SwiperSlide>
                  </Swiper>

                  <div className="disclaimer">
                    <p>
                      By clicking "Request early access", you agree to or{" "}
                      <u>Terms of Service</u> and <u>Privacy Policy</u>. We'll
                      occasionally send you account related emails.
                    </p>
                  </div>
                </div>
              </div>
            </EarlyAccessLeftTop>
          </EarlyAccessLeft>
        </EarlyAccessContainerLeft>

        {!isPortrait && (
          <EarlyAccessContainerRight>
            <section className="logo-img-large-container">
              <img className="logo-img-large" src={Logo} />
            </section>
          </EarlyAccessContainerRight>
        )}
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

  .disclaimer {
    display: block;
    font-size: 14px;
    padding-top: 50px;
    width: 300px;

    u {
      :hover {
        cursor: pointer;
        text-decoration: none;
      }
    }
  }

  @media (max-width: 900px) {
    width: 100%;
  }
`;

const Container = styled.div`
  display: flex;
`;

const EarlyAccessLeft = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: auto;
`;

const EarlyAccessLeftTop = styled.div`
  align-items: center;

  > section {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-size: 20px;
    > p {
      margin-left: 10px;
    }
  }

  h1 {
    font-size: 52px;
    align-items: left;
    text-align: left;
    margin-bottom: 100px;
    margin: 47px 0px 47px 9px;
  }

  .telem__slogan {
    font-size: 18px;
    line-height: 1.55;

    margin: 47px 0px 47px 10px;
  }
  .email__input {
    font-weight: 700;
    width: 272px;
    border-radius: 12px;
    display: block;
    font-size: 15px;
    line-height: 24px;
    padding: 12px 24px;
    transition: background-color 0.2s ease-out 0s;
    margin: 10px;
    outline: none;
    letter-spacing: -0.02em;
    border: 0px;
    align-items: left;
    cursor: pointer;
  }
  .input__wrap > button {
    font-weight: 700;
    width: 320px;
    border-radius: 12px;
    background-color: #35add8;
    letter-spacing: -0.02em;
    border: 0px;
    display: block;
    font-size: 15px;
    line-height: 24px;
    padding: 12px 24px;
    margin: 10px;
    transition: 0.2s ease-out 0s;
    cursor: pointer;
    :hover {
      opacity: 0.8;
    }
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
  @media (max-width: 900px) {
    display: none;
  }
`;
