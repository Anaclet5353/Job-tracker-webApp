import styles from "./NotFound.module.css";
import { Link } from "react-router-dom";

export default function NotFound(){
  return (
    <section className="container">
      <div className={`card ${styles.wrap}`}>
        <div className={styles.big}>404</div>
        <h2>Oops, page not found</h2>
        <p className={styles.sub}>The page you’re looking for doesn’t exist. Try going home.</p>
        <Link className="btn" to="/">Go to Landing</Link>
      </div>
    </section>
  );
}
