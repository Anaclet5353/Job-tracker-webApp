import { useState } from "react";
import styles from "./Login.module.css";
import { login } from "../api";
import { saveSession } from "../utils/auth";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function Login(){
  const [username, setUsername] = useState("demo");
  const [password, setPassword] = useState("demo");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const nav = useNavigate();
  const loc = useLocation() as any;

  async function handleSubmit(e: React.FormEvent){
    e.preventDefault();
    setLoading(true); setErr(null);
    try{
      const user = await login(username.trim(), password.trim());
      if(!user){ setErr("Invalid credentials"); }
      else{
        saveSession(user);
        nav(loc.state?.from?.pathname || "/home", { replace: true });
      }
    }catch(ex:any){
      setErr(ex.message || "Login failed");
    }finally{
      setLoading(false);
    }
  }

  return (
    <section className="container">
      <div className={`card ${styles.wrap}`}>
        <h2>Welcome back</h2>
        <p className={styles.sub}>Sign in to your JobTrack account.</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div>
            <label>Username</label>
            <input className="input" value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="e.g. johndoe" />
          </div>
          <div>
            <label>Password</label>
            <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          {err && <div className={styles.error}>{err}</div>}
          <button disabled={loading} className="btn" type="submit">{loading? "Signing in..." : "Sign In"}</button>
        </form>

        <p className={styles.small}>No account? <Link to="/register">Create one</Link></p>
      </div>
    </section>
  );
}
