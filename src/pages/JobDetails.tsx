import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./JobDetails.module.css";
import { getJobById, updateJob, deleteJob } from "../api";
import { Job, JobStatus } from "../types";

export default function JobDetails(){
  const { id } = useParams();
  const nav = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<JobStatus>("Applied");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");

  async function load(){
    setLoading(true);
    const data = await getJobById(Number(id));
    setJob(data);
    setCompany(data.company);
    setRole(data.role);
    setStatus(data.status);
    setDate(data.date);
    setDetails(data.details ?? "");
    setLoading(false);
  }

  useEffect(()=>{ load(); /* eslint-disable-next-line */ }, [id]);

  async function handleSave(e: React.FormEvent){
    e.preventDefault();
    if(!job) return;
    const payload = { company, role, status, date, details };
    await updateJob(job.id, payload);
    alert("Saved!");
  }

  async function handleDelete(){
    if(!job) return;
    if(!window.confirm("Delete this job?")) return;
    await deleteJob(job.id);
    nav("/home");
  }

  if(loading) return <section className="container"><div className="card">Loading...</div></section>;
  if(!job) return <section className="container"><div className="card">Not found.</div></section>;

  return (
    <section className="container">
      <div className={`card ${styles.wrap}`}>
        <div className={styles.header}>
          <h2>Edit Job</h2>
          <span className={`status ${
            status === "Rejected" ? "rejected" : status === "Interviewed" ? "interviewed" : "applied"
          }`}>{status}</span>
        </div>

        <form onSubmit={handleSave} className={styles.form}>
  <div className={styles.row}>
    <div>
      <label htmlFor="company">Company</label>
      <input
        id="company"
        className="input"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="Enter company name"
      />
    </div>
    <div>
      <label htmlFor="role">Role</label>
      <input
        id="role"
        className="input"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        placeholder="Enter job role"
      />
    </div>
  </div>

  <div className={styles.row}>
    <div>
      <label htmlFor="status">Status</label>
      <select
        id="status"
        className="input"
        value={status}
        onChange={(e) => setStatus(e.target.value as JobStatus)}
      >
        <option value="Applied">Applied</option>
        <option value="Interviewed">Interviewed</option>
        <option value="Rejected">Rejected</option>
      </select>
    </div>
    <div>
      <label htmlFor="date">Date</label>
      <input
        id="date"
        className="input"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
    </div>
  </div>

  <div>
    <label htmlFor="details">Details</label>
    <textarea
      id="details"
      className="input"
      rows={4}
      value={details}
      onChange={(e) => setDetails(e.target.value)}
      placeholder="Notes, requirements, contact info..."
    />
  </div>

  <div className={styles.actions}>
    <button className="btn" type="submit">Save</button>
    <button className="btn ghost" type="button" onClick={handleDelete}>Delete</button>
  </div>
</form>      </div>
    </section>
  );
}
