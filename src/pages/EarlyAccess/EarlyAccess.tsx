import React from "react";
import styles from "./EarlyAccess.module.css"; 

function EarlyAccess() {
  return (
    <main className={styles.main}>
      <section>
        <h1>EarlyAccess | Login side</h1>
        <p>text</p>
        <div>
          <input type="text" />
          <button type="submit">request early access</button>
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
