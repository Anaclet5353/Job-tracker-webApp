"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const JobDetails_module_css_1 = __importDefault(require("./JobDetails.module.css"));
const api_1 = require("../api");
function JobDetails() {
    const { id } = (0, react_router_dom_1.useParams)();
    const nav = (0, react_router_dom_1.useNavigate)();
    const [job, setJob] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [company, setCompany] = (0, react_1.useState)("");
    const [role, setRole] = (0, react_1.useState)("");
    const [status, setStatus] = (0, react_1.useState)("Applied");
    const [date, setDate] = (0, react_1.useState)("");
    const [details, setDetails] = (0, react_1.useState)("");
    async function load() {
        setLoading(true);
        const data = await (0, api_1.getJobById)(Number(id));
        setJob(data);
        setCompany(data.company);
        setRole(data.role);
        setStatus(data.status);
        setDate(data.date);
        setDetails(data.details ?? "");
        setLoading(false);
    }
    (0, react_1.useEffect)(() => { load(); /* eslint-disable-next-line */ }, [id]);
    async function handleSave(e) {
        e.preventDefault();
        if (!job)
            return;
        const payload = { company, role, status, date, details };
        await (0, api_1.updateJob)(job.id, payload);
        alert("Saved!");
    }
    async function handleDelete() {
        if (!job)
            return;
        if (!window.confirm("Delete this job?"))
            return;
        await (0, api_1.deleteJob)(job.id);
        nav("/home");
    }
    if (loading)
        return <section className="container"><div className="card">Loading...</div></section>;
    if (!job)
        return <section className="container"><div className="card">Not found.</div></section>;
    return (<section className="container">
      <div className={`card ${JobDetails_module_css_1.default.wrap}`}>
        <div className={JobDetails_module_css_1.default.header}>
          <h2>Edit Job</h2>
          <span className={`status ${status === "Rejected" ? "rejected" : status === "Interviewed" ? "interviewed" : "applied"}`}>{status}</span>
        </div>

        <form onSubmit={handleSave} className={JobDetails_module_css_1.default.form}>
  <div className={JobDetails_module_css_1.default.row}>
    <div>
      <label htmlFor="company">Company</label>
      <input id="company" className="input" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Enter company name"/>
    </div>
    <div>
      <label htmlFor="role">Role</label>
      <input id="role" className="input" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Enter job role"/>
    </div>
  </div>

  <div className={JobDetails_module_css_1.default.row}>
    <div>
      <label htmlFor="status">Status</label>
      <select id="status" className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Applied">Applied</option>
        <option value="Interviewed">Interviewed</option>
        <option value="Rejected">Rejected</option>
      </select>
    </div>
    <div>
      <label htmlFor="date">Date</label>
      <input id="date" className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)}/>
    </div>
  </div>

  <div>
    <label htmlFor="details">Details</label>
    <textarea id="details" className="input" rows={4} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Notes, requirements, contact info..."/>
  </div>

  <div className={JobDetails_module_css_1.default.actions}>
    <button className="btn" type="submit">Save</button>
    <button className="btn ghost" type="button" onClick={handleDelete}>Delete</button>
  </div>
    </form>      </div>
    </section>);
}
exports.default = JobDetails;
