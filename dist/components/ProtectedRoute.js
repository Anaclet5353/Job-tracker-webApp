"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const react_router_dom_1 = require("react-router-dom");
const auth_1 = require("../utils/auth");
function ProtectedRoute({ children }) {
    const loc = (0, react_router_dom_1.useLocation)();
    if (!(0, auth_1.isAuthed)()) {
        return <react_router_dom_1.Navigate to="/login" state={{ from: loc }} replace/>;
    }
    return <>{children}</>;
}
exports.default = ProtectedRoute;
