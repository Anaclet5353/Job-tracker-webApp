"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = require("react");
const Register_module_css_1 = __importDefault(require("./Register.module.css"));
const api_1 = require("../api");
const auth_1 = require("../utils/auth");
const react_router_dom_1 = require("react-router-dom");
function Register() {
    const [username, setUsername] = (0, react_1.useState)("");
    const [password, setPassword] = (0, react_1.useState)("");
    const [confirm, setConfirm] = (0, react_1.useState)("");
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [err, setErr] = (0, react_1.useState)(null);
    const nav = (0, react_router_dom_1.useNavigate)();
    async function handleSubmit(e) {
        e.preventDefault();
        setErr(null);
        if (password.length < 4)
            return setErr("Password must be at least 4 characters.");
        if (password !== confirm)
            return setErr("Passwords do not match.");
        setLoading(true);
        try {
            const user = await (0, api_1.register)(username.trim(), password.trim());
            (0, auth_1.saveSession)(user);
            nav("/home", { replace: true });
        }
        catch (ex) {
            setErr(ex.message || "Registration failed");
        }
        finally {
            setLoading(false);
        }
    }
    return (<section className="container">
      <div className={`card ${Register_module_css_1.default.wrap}`}>
        <h2>Create account</h2>
        <p className={Register_module_css_1.default.sub}>Track your applications in minutes.</p>

        <form onSubmit={handleSubmit} className={Register_module_css_1.default.form}>
          <div>
            <label>Username</label>
            <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="e.g. johndoe"/>
          </div>
          <div>
            <label>Password</label>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"/>
          </div>
          <div>
            <label>Confirm Password</label>
            <input className="input" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="••••••••"/>
          </div>
          {err && <div className={Register_module_css_1.default.error}>{err}</div>}
          <button disabled={loading} className="btn" type="submit">{loading ? "Creating..." : "Create Account"}</button>
        </form>

        <p className={Register_module_css_1.default.small}>Already have an account? <react_router_dom_1.Link to="/login">Sign in</react_router_dom_1.Link></p>
      </div>
    </section>);
}
exports.default = Register;
