import styles from "./Landing.module.css";
import { Link } from "react-router-dom";

export default function Landing(){
  return (
    <section className="container">
      <div className={`${styles.hero} card`}>
        <div className={styles.left}>
          <h1>Track your job applications with confidence.</h1>
          <p className={styles.sub}>
            Simple dashboards, powerful filters, and clean insights.
            Know what’s <span className="status applied">Applied</span>, who you’ve <span className="status interviewed">Interviewed</span> with, and what got <span className="status rejected">Rejected</span>.
          </p>
          <div className={styles.cta}>
            <Link className="btn" to="/register">Get Started</Link>
            <Link className="btn ghost" to="/login">I already have an account</Link>
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.cardy}>
            <div className={styles.circle}></div>
            <div className={styles.circle2}></div>
            <div className={styles.mock}>
              <div className={styles.line}/>
              <div className={styles.line}/>
              <div className={styles.line}/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
