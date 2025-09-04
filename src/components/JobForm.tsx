import { useEffect, useState } from "react";
import styles from "./JobForm.module.css";
import { Job, JobStatus } from "../types";

type Props = {
  initial?: Partial<Job>;
  onSubmit: (data: Omit<Job, "id"> | Partial<Job>) => void;
  mode: "create" | "edit";
};

const statuses: JobStatus[] = ["Applied", "Interviewed", "Rejected"];

export default function JobForm({ initial = {}, onSubmit, mode }: Props){
  const [company, setCompany] = useState(initial.company ?? "");
  const [role, setRole] = useState(initial.role ?? "");
  const [status, setStatus] = useState<JobStatus>((initial.status as JobStatus) ?? "Applied");
  const [date, setDate] = useState(initial.date ?? new Date().toISOString().slice(0,10));
  const [details, setDetails] = useState(initial.details ?? "");

  useEffect(() => {
    setCompany(initial.company ?? "");
    setRole(initial.role ?? "");
    setStatus((initial.status as JobStatus) ?? "Applied");
    setDate(initial.date ?? new Date().toISOString().slice(0,10));
    setDetails(initial.details ?? "");
  }, [initial]);

  function handleSubmit(e: React.FormEvent){
    e.preventDefault();
    if(!company.trim() || !role.trim()){
      alert("Company and Role are required.");
      return;
    }
    onSubmit({ company, role, status, date, details, userId: (initial as any).userId ?? 0 });
  }

  return (
    <form className={`card ${styles.form}`} onSubmit={handleSubmit}>
  <div className={styles.row}>
    <div>
      <label htmlFor="company">Company</label>
      <input
        id="company"
        className="input"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="e.g. Google"
      />
    </div>
    <div>
      <label htmlFor="role">Role</label>
      <input
        id="role"
        className="input"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        placeholder="e.g. Frontend Engineer"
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
        {statuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
    <div>
      <label htmlFor="date">Date Applied</label>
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
      rows={3}
      value={details}
      onChange={(e) => setDetails(e.target.value)}
      placeholder="Notes, duties, requirements, contact info..."
    />
  </div>

  <div className={styles.actions}>
    <button className="btn" type="submit">
      {mode === "create" ? "Add Job" : "Save Changes"}
    </button>
  </div>
</form>

  );
}
