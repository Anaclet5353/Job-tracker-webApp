import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";
import { isAuthed, logout, getUser } from "../utils/auth";

export default function Navbar(){
  const loc = useLocation();
  const authed = isAuthed();
  const user = getUser();

  return (
    <header className={styles.nav}>
      <div className="container" style={{paddingTop: 0, paddingBottom: 0}}>
        <div className={styles.row}>
          <Link to="/" className={styles.brand}>Job<span>Track</span></Link>
          <nav className={styles.links}>
            <Link className={loc.pathname === "/" ? styles.active : ""} to="/">Landing</Link>
            {authed && <Link className={loc.pathname.startsWith("/home") ? styles.active : ""} to="/home">Home</Link>}
            {!authed && <Link className={loc.pathname === "/login" ? styles.active : ""} to="/login">Login</Link>}
            {!authed && <Link className={loc.pathname === "/register" ? styles.active : ""} to="/register">Register</Link>}
            {authed && (
              <>
                <span className={styles.user}>Hi, {user?.username}</span>
                <button className="btn ghost" onClick={() => { logout(); window.location.href="/"; }}>Logout</button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
