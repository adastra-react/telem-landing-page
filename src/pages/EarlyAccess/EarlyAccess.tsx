import { useState } from "react";
import { useNavigate } from "react-router-dom";

import styled from "styled-components";
import Wrapper from "../../helpers/Wrapper";
import Logo from "../../assets/images/SVG/logo-outline.svg";
import MediaQuery, { useMediaQuery } from "react-responsive";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import { SwiperButtonNext } from "../../components/button/SwiperButton";
import axios from "axios";

function EarlyAccess() {
  const [email, setEmail] = useState("");
  const [emailValid, setEmailValid] = useState(false);
  const [name, setName] = useState("");
  const [nameValid, setNameValid] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneValid, setPhoneValid] = useState(false);
  const navigate = useNavigate();
  const isPortrait = useMediaQuery({
    query: "(orientation: portrait)",
  });
  const isTabletOrMobile = useMediaQuery({ maxWidth: 1224 });
  const swiper = useSwiper();

  function validateEmailInterceptor(e: any) {
    setEmail(e.target.value);
    var filter =
      /^\s*[\w\-\+_]+(\.[\w\-\+_]+)*\@[\w\-\+_]+\.[\w\-\+_]+(\.[\w\-\+_]+)*\s*$/;
    let pass = String(e.target.value).search(filter) != -1;
    if (pass) {
      setEmailValid(true);
      return true;
    } else {
      setEmailValid(false);
      return false;
    }
  }
  function validateNameInterceptor(e: any) {
    setName(e.target.value);

    if (e.target.value.length > 3) {
      setNameValid(true);
      return true;
    } else {
      setNameValid(false);
      return false;
    }
  }
  function validatePhone(e: any) {
    setPhone(e.target.value);
    if (String(e.target.value).length == 10) {
      setPhoneValid(true);
    } else {
      setPhoneValid(false);
      return false;
    }
  }

  function submit() {
    if (emailValid && nameValid && phoneValid) {
      axios
        .post("https://submit-form.com/iapMVxvl", {
          email,
          name,
          phone,
        })
        .then(function (response) {
          navigate("/success");
        })
        .catch(function (response) {
          alert("Form not submitted. Please check internet connection.");
        });
    } else if (!phoneValid) {
      alert("10 digit dialing");
    }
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
                    allowTouchMove={false}
                  >
                    <SwiperSlide>
                      {" "}
                      <div className="input__wrap">
                        <input
                          className="email__input"
                          type="email"
                          placeholder="Your email..."
                          onChange={(e) => {
                            validateEmailInterceptor(e);
                          }}
                          required
                        />

                        {emailValid ? (
                          <SwiperButtonNext text="Request Early Access" />
                        ) : (
                          <button
                            onClick={() => {
                              alert("Valid Email Required");
                            }}
                          >
                            Request Early Access
                          </button>
                        )}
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
                            validateNameInterceptor(e);
                          }}
                          required
                        />
                        {nameValid ? (
                          <SwiperButtonNext text="Next" />
                        ) : (
                          <button
                            onClick={() => {
                              alert("Full Name Required");
                            }}
                          >
                            Next
                          </button>
                        )}
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      {" "}
                      <div className="input__wrap">
                        <input
                          className="email__input"
                          type="number"
                          placeholder="Your Phone Number..."
                          onChange={(e) => {
                            validatePhone(e);
                          }}
                          required
                        />
                        <button
                          onClick={() => {
                            submit();
                          }}
                        >
                          Submit
                        </button>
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
