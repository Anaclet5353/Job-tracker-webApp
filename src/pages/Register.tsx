import { useState } from "react";
import styles from "./Register.module.css";
import { register } from "../api";
import { saveSession } from "../utils/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Register(){
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const nav = useNavigate();

  async function handleSubmit(e: React.FormEvent){
    e.preventDefault();
    setErr(null);
    if(password.length < 4) return setErr("Password must be at least 4 characters.");
    if(password !== confirm) return setErr("Passwords do not match.");
    setLoading(true);
    try{
      const user = await register(username.trim(), password.trim());
      saveSession(user);
      nav("/home", { replace: true });
    }catch(ex:any){
      setErr(ex.message || "Registration failed");
    }finally{
      setLoading(false);
    }
  }

  return (
    <section className="container">
      <div className={`card ${styles.wrap}`}>
        <h2>Create account</h2>
        <p className={styles.sub}>Track your applications in minutes.</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div>
            <label>Username</label>
            <input className="input" value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="e.g. johndoe" />
          </div>
          <div>
            <label>Password</label>
            <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          <div>
            <label>Confirm Password</label>
            <input className="input" type="password" value={confirm} onChange={(e)=>setConfirm(e.target.value)} placeholder="••••••••" />
          </div>
          {err && <div className={styles.error}>{err}</div>}
          <button disabled={loading} className="btn" type="submit">{loading? "Creating..." : "Create Account"}</button>
        </form>

        <p className={styles.small}>Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </section>
  );
}
