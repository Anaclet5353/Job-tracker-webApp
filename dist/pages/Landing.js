"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Landing_module_css_1 = __importDefault(require("./Landing.module.css"));
const react_router_dom_1 = require("react-router-dom");
function Landing() {
    return (<section className="container">
      <div className={`${Landing_module_css_1.default.hero} card`}>
        <div className={Landing_module_css_1.default.left}>
          <h1>Track your job applications with confidence.</h1>
          <p className={Landing_module_css_1.default.sub}>
            Simple dashboards, powerful filters, and clean insights.
            Know what’s <span className="status applied">Applied</span>, who you’ve <span className="status interviewed">Interviewed</span> with, and what got <span className="status rejected">Rejected</span>.
          </p>
          <div className={Landing_module_css_1.default.cta}>
            <react_router_dom_1.Link className="btn" to="/register">Get Started</react_router_dom_1.Link>
            <react_router_dom_1.Link className="btn ghost" to="/login">I already have an account</react_router_dom_1.Link>
          </div>
        </div>
        <div className={Landing_module_css_1.default.right}>
          <div className={Landing_module_css_1.default.cardy}>
            <div className={Landing_module_css_1.default.circle}></div>
            <div className={Landing_module_css_1.default.circle2}></div>
            <div className={Landing_module_css_1.default.mock}>
              <div className={Landing_module_css_1.default.line}/>
              <div className={Landing_module_css_1.default.line}/>
              <div className={Landing_module_css_1.default.line}/>
            </div>
          </div>
        </div>
      </div>
    </section>);
}
exports.default = Landing;
