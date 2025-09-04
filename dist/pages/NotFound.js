"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const NotFound_module_css_1 = __importDefault(require("./NotFound.module.css"));
const react_router_dom_1 = require("react-router-dom");
function NotFound() {
    return (<section className="container">
      <div className={`card ${NotFound_module_css_1.default.wrap}`}>
        <div className={NotFound_module_css_1.default.big}>404</div>
        <h2>Oops, page not found</h2>
        <p className={NotFound_module_css_1.default.sub}>The page you’re looking for doesn’t exist. Try going home.</p>
        <react_router_dom_1.Link className="btn" to="/">Go to Landing</react_router_dom_1.Link>
      </div>
    </section>);
}
exports.default = NotFound;
