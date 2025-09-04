"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = require("react");
const Login_module_css_1 = __importDefault(require("./Login.module.css"));
const api_1 = require("../api");
const auth_1 = require("../utils/auth");
const react_router_dom_1 = require("react-router-dom");
function Login() {
    const [username, setUsername] = (0, react_1.useState)("demo");
    const [password, setPassword] = (0, react_1.useState)("demo");
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [err, setErr] = (0, react_1.useState)(null);
    const nav = (0, react_router_dom_1.useNavigate)();
    const loc = (0, react_router_dom_1.useLocation)();
    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setErr(null);
        try {
            const user = await (0, api_1.login)(username.trim(), password.trim());
            if (!user) {
                setErr("Invalid credentials");
            }
            else {
                (0, auth_1.saveSession)(user);
                nav(loc.state?.from?.pathname || "/home", { replace: true });
            }
        }
        catch (ex) {
            setErr(ex.message || "Login failed");
        }
        finally {
            setLoading(false);
        }
    }
    return (<section className="container">
      <div className={`card ${Login_module_css_1.default.wrap}`}>
        <h2>Welcome back</h2>
        <p className={Login_module_css_1.default.sub}>Sign in to your JobTrack account.</p>

        <form onSubmit={handleSubmit} className={Login_module_css_1.default.form}>
          <div>
            <label>Username</label>
            <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="e.g. johndoe"/>
          </div>
          <div>
            <label>Password</label>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"/>
          </div>
          {err && <div className={Login_module_css_1.default.error}>{err}</div>}
          <button disabled={loading} className="btn" type="submit">{loading ? "Signing in..." : "Sign In"}</button>
        </form>

        <p className={Login_module_css_1.default.small}>No account? <react_router_dom_1.Link to="/register">Create one</react_router_dom_1.Link></p>
      </div>
    </section>);
}
exports.default = Login;
