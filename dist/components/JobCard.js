"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_router_dom_1 = require("react-router-dom");
const JobCard_module_css_1 = __importDefault(require("./JobCard.module.css"));
function JobCard({ job, onDelete }) {
    const statusClass = job.status === "Rejected" ? "rejected" :
        job.status === "Interviewed" ? "interviewed" : "applied";
    return (<div className={`card ${JobCard_module_css_1.default.card}`}>
      <div className={JobCard_module_css_1.default.header}>
        <div>
          <h3 className={JobCard_module_css_1.default.title}>{job.company}</h3>
          <p className={JobCard_module_css_1.default.role}>{job.role}</p>
        </div>
        <span className={`status ${statusClass}`}>{job.status}</span>
      </div>

      <p className={JobCard_module_css_1.default.date}>Applied: {new Date(job.date).toLocaleDateString()}</p>
      {job.details && <p className={JobCard_module_css_1.default.details}>{job.details}</p>}

      <div className={JobCard_module_css_1.default.actions}>
        <react_router_dom_1.Link className="btn" to={`/jobs/${job.id}`}>View</react_router_dom_1.Link>
        <button className="btn ghost" onClick={() => onDelete(job.id)}>Delete</button>
      </div>
    </div>);
}
exports.default = JobCard;
