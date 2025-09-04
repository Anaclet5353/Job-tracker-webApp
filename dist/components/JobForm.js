"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = require("react");
const JobForm_module_css_1 = __importDefault(require("./JobForm.module.css"));
const statuses = ["Applied", "Interviewed", "Rejected"];
function JobForm({ initial = {}, onSubmit, mode }) {
    const [company, setCompany] = (0, react_1.useState)(initial.company ?? "");
    const [role, setRole] = (0, react_1.useState)(initial.role ?? "");
    const [status, setStatus] = (0, react_1.useState)(initial.status ?? "Applied");
    const [date, setDate] = (0, react_1.useState)(initial.date ?? new Date().toISOString().slice(0, 10));
    const [details, setDetails] = (0, react_1.useState)(initial.details ?? "");
    (0, react_1.useEffect)(() => {
        setCompany(initial.company ?? "");
        setRole(initial.role ?? "");
        setStatus(initial.status ?? "Applied");
        setDate(initial.date ?? new Date().toISOString().slice(0, 10));
        setDetails(initial.details ?? "");
    }, [initial]);
    function handleSubmit(e) {
        e.preventDefault();
        if (!company.trim() || !role.trim()) {
            alert("Company and Role are required.");
            return;
        }
        onSubmit({ company, role, status, date, details, userId: initial.userId ?? 0 });
    }
    return (<form className={`card ${JobForm_module_css_1.default.form}`} onSubmit={handleSubmit}>
  <div className={JobForm_module_css_1.default.row}>
    <div>
      <label htmlFor="company">Company</label>
      <input id="company" className="input" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Google"/>
    </div>
    <div>
      <label htmlFor="role">Role</label>
      <input id="role" className="input" value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Frontend Engineer"/>
    </div>
  </div>

  <div className={JobForm_module_css_1.default.row}>
    <div>
      <label htmlFor="status">Status</label>
      <select id="status" className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
        {statuses.map((s) => (<option key={s} value={s}>
            {s}
          </option>))}
      </select>
    </div>
    <div>
      <label htmlFor="date">Date Applied</label>
      <input id="date" className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)}/>
    </div>
  </div>

  <div>
    <label htmlFor="details">Details</label>
    <textarea id="details" className="input" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Notes, duties, requirements, contact info..."/>
  </div>

  <div className={JobForm_module_css_1.default.actions}>
    <button className="btn" type="submit">
      {mode === "create" ? "Add Job" : "Save Changes"}
    </button>
  </div>
    </form>);
}
exports.default = JobForm;
