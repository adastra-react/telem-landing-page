import React, { Suspense, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import axios from "axios";
import { SwiperButtonNext } from "../../components/button/SwiperButton";
import SplineScene from "../../assets/Spline/scene.splinecode";
import "./LandingSection.css";

const Spline = React.lazy(() => import("@splinetool/react-spline"));

function LandingSection() {
  const [email, setEmail] = useState("");
  const [emailValid, setEmailValid] = useState(false);
  const [name, setName] = useState("");
  const [nameValid, setNameValid] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneValid, setPhoneValid] = useState(false);
  const navigate = useNavigate();

  function validateEmailInterceptor(e) {
    setEmail(e.target.value);
    const filter =
      /^\s*[\w+_-]+(\.[\w+_-]+)*@[\w+_-]+\.[\w+_-]+(\.[\w+_-]+)*\s*$/;
    const pass = String(e.target.value).search(filter) !== -1;

    if (pass) {
      setEmailValid(true);
      return true;
    }

    setEmailValid(false);
    return false;
  }

  function validateNameInterceptor(e) {
    setName(e.target.value);

    if (e.target.value.length > 3) {
      setNameValid(true);
      return true;
    }

    setNameValid(false);
    return false;
  }

  function validatePhone(e) {
    const numericPhone = String(e.target.value).replace(/\D/g, "").slice(0, 10);
    setPhone(numericPhone);

    if (numericPhone.length === 10) {
      setPhoneValid(true);
      return true;
    }

    setPhoneValid(false);
    return false;
  }

  function submit() {
    if (emailValid && nameValid && phoneValid) {
      axios
        .post("https://submit-form.com/iapMVxvl", {
          email,
          name,
          phone,
        })
        .then(function () {
          navigate("/success");
        })
        .catch(function () {
          alert("Form not submitted. Please check internet connection.");
        });
    } else if (!phoneValid) {
      alert("10 digit dialing");
    }
  }

  return (
    <section className="landing-section" id="platform">
      <div className="landing-page-tagline">
        <div className="landing-page-cont">
          <div className="landing-section-main-text-cont">
            <div className="landing-section-eyebrow">
              Smart Airbnb operations
            </div>
            <h1 className="landing-section-main-text">
              Take control of your Airbnb business
            </h1>
            <div className="early-access-info-cont">
              <p className="landing-section-secondary-text">
                Handle self check-ins, guest access, and day-to-day property
                operations from one polished control center.
              </p>

              <div className="landing-section-feature-list">
                <span>Guest-ready access</span>
                <span>Cleaner handoffs</span>
                <span>Multi-property visibility</span>
              </div>

              <div className="landing-section-proof-grid">
                <div className="landing-section-proof-card">
                  <strong>24/7</strong>
                  <span>Stay ready with seamless self check-in flows.</span>
                </div>
                <div className="landing-section-proof-card">
                  <strong>One dashboard</strong>
                  <span>
                    Monitor spaces, devices, and guest access in one place.
                  </span>
                </div>
              </div>

              <div className="landing-page-form-shell">
                <div className="landing-page-form-header">
                  <div>
                    <strong>Request early access</strong>
                    <p>Answer three quick prompts and we will reach out.</p>
                  </div>
                  <span className="landing-page-form-step">3 steps</span>
                </div>

                <div className="landing-page-input-container">
                  <div className="swiper_container">
                    <Swiper spaceBetween={50} slidesPerView={1} allowTouchMove={false}>
                      <SwiperSlide>
                        <div className="input__wrap">
                          <input
                            type="email"
                            placeholder="Your email..."
                            onChange={validateEmailInterceptor}
                            required
                          />

                          {emailValid ? (
                            <SwiperButtonNext text="Continue" />
                          ) : (
                            <button
                              onClick={() => {
                                alert("Valid Email Required");
                              }}
                            >
                              Continue
                            </button>
                          )}
                        </div>
                      </SwiperSlide>

                      <SwiperSlide>
                        <div className="input__wrap">
                          <input
                            className="email__input"
                            type="text"
                            placeholder="Your Full Name..."
                            onChange={validateNameInterceptor}
                            required
                          />

                          {nameValid ? (
                            <SwiperButtonNext text="Next step" />
                          ) : (
                            <button
                              onClick={() => {
                                alert("Full Name Required");
                              }}
                            >
                              Next step
                            </button>
                          )}
                        </div>
                      </SwiperSlide>

                      <SwiperSlide>
                        <div className="input__wrap">
                          <input
                            className="email__input"
                            type="tel"
                            inputMode="numeric"
                            placeholder="Your Phone Number..."
                            onChange={validatePhone}
                            required
                          />
                          <button onClick={submit}>Submit</button>
                        </div>
                      </SwiperSlide>
                    </Swiper>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="landing-section-main-image-cont">
            <div className="spline-wrapper">
              <div className="spline-badge spline-badge-top">
                Guest entry synced
              </div>
              <div className="spline-badge spline-badge-bottom">
                Dashboard live
              </div>

              <Suspense fallback={<div style={{ color: "white" }}>Loading...</div>}>
                <div className="spline-stage">
                  <Spline className="spline" scene={SplineScene} />
                </div>
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LandingSection;
