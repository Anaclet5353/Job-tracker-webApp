import { Link } from "react-router-dom";
import styles from "./JobCard.module.css";
import { Job } from "../types";

export default function JobCard({ job, onDelete }: { job: Job; onDelete: (id: number)=>void; }){
  const statusClass =
    job.status === "Rejected" ? "rejected" :
    job.status === "Interviewed" ? "interviewed" : "applied";

  return (
    <div className={`card ${styles.card}`}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>{job.company}</h3>
          <p className={styles.role}>{job.role}</p>
        </div>
        <span className={`status ${statusClass}`}>{job.status}</span>
      </div>

      <p className={styles.date}>Applied: {new Date(job.date).toLocaleDateString()}</p>
      {job.details && <p className={styles.details}>{job.details}</p>}

      <div className={styles.actions}>
        <Link className="btn" to={`/jobs/${job.id}`}>View</Link>
        <button className="btn ghost" onClick={() => onDelete(job.id)}>Delete</button>
      </div>
    </div>
  );
}
