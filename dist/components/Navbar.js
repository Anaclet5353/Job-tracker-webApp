"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_router_dom_1 = require("react-router-dom");
const Navbar_module_css_1 = __importDefault(require("./Navbar.module.css"));
const auth_1 = require("../utils/auth");
function Navbar() {
    const loc = (0, react_router_dom_1.useLocation)();
    const authed = (0, auth_1.isAuthed)();
    const user = (0, auth_1.getUser)();
    return (<header className={Navbar_module_css_1.default.nav}>
      <div className="container" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className={Navbar_module_css_1.default.row}>
          <react_router_dom_1.Link to="/" className={Navbar_module_css_1.default.brand}>Job<span>Track</span></react_router_dom_1.Link>
          <nav className={Navbar_module_css_1.default.links}>
            <react_router_dom_1.Link className={loc.pathname === "/" ? Navbar_module_css_1.default.active : ""} to="/">Landing</react_router_dom_1.Link>
            {authed && <react_router_dom_1.Link className={loc.pathname.startsWith("/home") ? Navbar_module_css_1.default.active : ""} to="/home">Home</react_router_dom_1.Link>}
            {!authed && <react_router_dom_1.Link className={loc.pathname === "/login" ? Navbar_module_css_1.default.active : ""} to="/login">Login</react_router_dom_1.Link>}
            {!authed && <react_router_dom_1.Link className={loc.pathname === "/register" ? Navbar_module_css_1.default.active : ""} to="/register">Register</react_router_dom_1.Link>}
            {authed && (<>
                <span className={Navbar_module_css_1.default.user}>Hi, {user?.username}</span>
                <button className="btn ghost" onClick={() => { (0, auth_1.logout)(); window.location.href = "/"; }}>Logout</button>
              </>)}
          </nav>
        </div>
      </div>
    </header>);
}
exports.default = Navbar;
