import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./EarlyAccess.module.css";

function EarlyAccess() {
  const navigate = useNavigate();
  return (
    <main className={styles.main}>
      <section>
        <h1>EarlyAccess | Login side</h1>
        <p>text</p>
        <div>
          <input type="text" />
          <button type="submit" onClick={() => navigate("/Early-Access")}>
            request early access
          </button>
        </div>
        <div>
          <p>disclaimer</p>
        </div>
      </section>
      <section>
        <h2>logo</h2>
        <img src="" alt="img" />
      </section>
    </main>
  );
}

export default EarlyAccess;
