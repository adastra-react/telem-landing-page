import React, { Suspense, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./LandingSection.css";
// import SmartCityImage from '../../assets/images/SVG/home-illlustration.svg'
import SplineScene from "../../assets/Spline/scene.splinecode";

// import Spline from '@splinetool/react-spline';
const Spline = React.lazy(() => import("@splinetool/react-spline"));

function LandingSection() {
  const [email, setEmail] = useState("");
  const [emailValid, setEmailValid] = useState(false);
  const navigate = useNavigate();

  function validateEmailInterceptor(e) {
    setEmail(e);
    var filter =
      /^\s*[\w\-\+_]+(\.[\w\-\+_]+)*\@[\w\-\+_]+\.[\w\-\+_]+(\.[\w\-\+_]+)*\s*$/;
    let pass = String(e).search(filter) != -1;
    if (pass) {
      setEmailValid(true);
      return true;
    } else {
      setEmailValid(false);
      return false;
    }
  }

  function submit() {
    if (emailValid) {
      axios
        .post("https://submit-form.com/", {
          email,
        })
        .then(function (response) {
          navigate("/success");
        })
        .catch(function (response) {
          alert("Form not submitted. Please check internet connection.");
        });
    } else {
      alert("Email not valid");
    }
  }

  return (
    <div className="landing-section">
      <section className="landing-page-tagline">
        <div className="landing-page-cont">
          <div className="landing-section-main-text-cont">
            <h1 className="landing-section-main-text">
              Take Control of Your Airbnb business
            </h1>
            <div className="early-access-info-cont">
              <p className="landing-section-secondary-text">
                Take care of self-check-ins and smart airbnb management while
                guess focuses on relaxing
              </p>
              <div className="landing-page-input-container">
                <input
                  placeholder="Your email"
                  type="email"
                  name=""
                  id=""
                  onChange={(e) => {
                    validateEmailInterceptor(e.target.value);
                  }}
                />
                <button
                  type="submit"
                  onClick={() => {
                    submit();
                  }}
                >
                  Request early access
                </button>
              </div>
            </div>
          </div>
          <div className="spline-wrapper">
            <Suspense
              fallback={<div style={{ color: "white" }}>Loading...</div>}
            >
              <Spline
                className="spline"
                scene={SplineScene}
                onLoad={() => console.log("Spline loaded")}
              />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingSection;
