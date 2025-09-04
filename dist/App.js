"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_router_dom_1 = require("react-router-dom");
const Landing_1 = __importDefault(require("./pages/Landing"));
const Login_1 = __importDefault(require("./pages/Login"));
const Register_1 = __importDefault(require("./pages/Register"));
const Home_1 = __importDefault(require("./pages/Home"));
const JobDetails_1 = __importDefault(require("./pages/JobDetails"));
const NotFound_1 = __importDefault(require("./pages/NotFound"));
const ProtectedRoute_1 = __importDefault(require("./components/ProtectedRoute"));
const Navbar_1 = __importDefault(require("./components/Navbar"));
function App() {
    return (<react_router_dom_1.BrowserRouter>
      <Navbar_1.default />
      <react_router_dom_1.Routes>
        <react_router_dom_1.Route path="/" element={<Landing_1.default />}/>
        <react_router_dom_1.Route path="/login" element={<Login_1.default />}/>
        <react_router_dom_1.Route path="/register" element={<Register_1.default />}/>

        <react_router_dom_1.Route path="/home" element={<ProtectedRoute_1.default>
              <Home_1.default />
            </ProtectedRoute_1.default>}/>

        <react_router_dom_1.Route path="/jobs/:id" element={<ProtectedRoute_1.default>
              <JobDetails_1.default />
            </ProtectedRoute_1.default>}/>

        <react_router_dom_1.Route path="*" element={<NotFound_1.default />}/>
      </react_router_dom_1.Routes>
    </react_router_dom_1.BrowserRouter>);
}
exports.default = App;
