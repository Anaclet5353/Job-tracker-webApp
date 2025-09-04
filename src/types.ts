export type JobStatus = "Applied" | "Interviewed" | "Rejected";

export interface User {
  id: number;
  username: string;
  password: string;
}

export interface Job {
  id: number;
  userId: number;
  company: string;
  role: string;
  status: JobStatus;
  date: string; // ISO date
  details?: string;
}
