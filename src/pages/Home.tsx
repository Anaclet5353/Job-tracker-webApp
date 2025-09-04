import { useEffect, useMemo, useState } from "react";
import styles from "./Home.module.css";
import { useSearchParams } from "react-router-dom";
import { createJob, deleteJob, getJobs } from "../api";
import { getUser } from "../utils/auth";
import { Job, JobStatus } from "../types";
import JobCard from "../components/JobCard";
import JobForm from "../components/JobForm";

export default function Home(){
  const user = getUser()!;
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const status = (searchParams.get("status") ?? "") as "" | JobStatus;
  const sort = (searchParams.get("sort") ?? "desc") as "asc" | "desc";

  async function load(){
    setLoading(true);
    const data = await getJobs(user.id);
    setJobs(data);
    setLoading(false);
  }

  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  const filtered = useMemo(() => {
    let list = [...jobs];
    if(q){
      const str = q.toLowerCase();
      list = list.filter(j => j.company.toLowerCase().includes(str) || j.role.toLowerCase().includes(str));
    }
    if(status){
      list = list.filter(j => j.status === status);
    }
    list.sort((a,b) => {
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return sort === "asc" ? da - db : db - da;
    });
    return list;
  }, [jobs, q, status, sort]);

  async function handleAdd(data: Omit<Job, "id"> | Partial<Job>){
    const payload = { ...(data as Omit<Job, "id">), userId: user.id };
    await createJob(payload);
    await load();
  }

  async function handleDelete(id: number){
    if(!window.confirm("Delete this job?")) return;
    await deleteJob(id);
    await load();
  }

  function setParam(name: string, value: string){
    const next = new URLSearchParams(searchParams);
    if(value) next.set(name, value); else next.delete(name);
    setSearchParams(next);
  }

return (
  <section className="container">
    <div className={`card ${styles.toolbar}`}>
      <input
        className="input"
        placeholder="Search by company or role..."
        value={q}
        onChange={(e) => setParam("q", e.target.value)}
      />

      <label>
        Status
        <select
          className="input"
          value={status}
          onChange={(e) => setParam("status", e.target.value)}
        >
          <option value="">All statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interviewed">Interviewed</option>
          <option value="Rejected">Rejected</option>
        </select>
      </label>

      <label>
        Sort by date
        <select
          className="input"
          value={sort}
          onChange={(e) => setParam("sort", e.target.value)}
        >
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
      </label>
    </div>

    <JobForm mode="create" onSubmit={handleAdd} initial={{ userId: user.id }} />

    <div className={`grid cols-2 ${styles.gridWrapper}`}>
      {loading ? (
        <div className="card">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="card">No jobs match your filters.</div>
      ) : (
        filtered.map((job) => (
          <JobCard key={job.id} job={job} onDelete={handleDelete} />
        ))
      )}
    </div>
  </section>
);
}
