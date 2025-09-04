"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = require("react");
const Home_module_css_1 = __importDefault(require("./Home.module.css"));
const react_router_dom_1 = require("react-router-dom");
const api_1 = require("../api");
const auth_1 = require("../utils/auth");
const JobCard_1 = __importDefault(require("../components/JobCard"));
const JobForm_1 = __importDefault(require("../components/JobForm"));
function Home() {
    const user = (0, auth_1.getUser)();
    const [jobs, setJobs] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [searchParams, setSearchParams] = (0, react_router_dom_1.useSearchParams)();
    const q = searchParams.get("q") ?? "";
    const status = (searchParams.get("status") ?? "");
    const sort = (searchParams.get("sort") ?? "desc");
    async function load() {
        setLoading(true);
        const data = await (0, api_1.getJobs)(user.id);
        setJobs(data);
        setLoading(false);
    }
    (0, react_1.useEffect)(() => { load(); /* eslint-disable-next-line */ }, []);
    const filtered = (0, react_1.useMemo)(() => {
        let list = [...jobs];
        if (q) {
            const str = q.toLowerCase();
            list = list.filter(j => j.company.toLowerCase().includes(str) || j.role.toLowerCase().includes(str));
        }
        if (status) {
            list = list.filter(j => j.status === status);
        }
        list.sort((a, b) => {
            const da = new Date(a.date).getTime();
            const db = new Date(b.date).getTime();
            return sort === "asc" ? da - db : db - da;
        });
        return list;
    }, [jobs, q, status, sort]);
    async function handleAdd(data) {
        const payload = { ...data, userId: user.id };
        await (0, api_1.createJob)(payload);
        await load();
    }
    async function handleDelete(id) {
        if (!window.confirm("Delete this job?"))
            return;
        await (0, api_1.deleteJob)(id);
        await load();
    }
    function setParam(name, value) {
        const next = new URLSearchParams(searchParams);
        if (value)
            next.set(name, value);
        else
            next.delete(name);
        setSearchParams(next);
    }
    return (<section className="container">
    <div className={`card ${Home_module_css_1.default.toolbar}`}>
      <input className="input" placeholder="Search by company or role..." value={q} onChange={(e) => setParam("q", e.target.value)}/>

      <label>
        Status
        <select className="input" value={status} onChange={(e) => setParam("status", e.target.value)}>
          <option value="">All statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interviewed">Interviewed</option>
          <option value="Rejected">Rejected</option>
        </select>
      </label>

      <label>
        Sort by date
        <select className="input" value={sort} onChange={(e) => setParam("sort", e.target.value)}>
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
      </label>
    </div>

    <JobForm_1.default mode="create" onSubmit={handleAdd} initial={{ userId: user.id }}/>

    <div className={`grid cols-2 ${Home_module_css_1.default.gridWrapper}`}>
      {loading ? (<div className="card">Loading...</div>) : filtered.length === 0 ? (<div className="card">No jobs match your filters.</div>) : (filtered.map((job) => (<JobCard_1.default key={job.id} job={job} onDelete={handleDelete}/>)))}
    </div>
  </section>);
}
exports.default = Home;
