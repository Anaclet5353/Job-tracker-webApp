import axios from "axios";
import { Job, User } from "./types";

// Create axios instance with no baseURL (React proxy will forward requests)
export const api = axios.create({});

// ===== Users (auth is mocked) =====
export async function login(username: string, password: string): Promise<User | null> {
  const res = await api.get<User[]>(`/users?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`);
  return res.data[0] ?? null;
}

export async function register(username: string, password: string): Promise<User> {
  const user: Omit<User, "id"> = { username, password };
  const res = await api.post<User>("/users", user);
  return res.data;
}

// ===== Jobs =====
export async function getJobs(userId: number): Promise<Job[]> {
  const res = await api.get<Job[]>(`/jobs?userId=${userId}`);
  return res.data;
}

export async function getJobById(id: number): Promise<Job> {
  const res = await api.get<Job>(`/jobs/${id}`);
  return res.data;
}

export async function createJob(job: Omit<Job, "id">): Promise<Job> {
  const res = await api.post<Job>("/jobs", job);
  return res.data;
}

export async function updateJob(id: number, job: Partial<Job>): Promise<Job> {
  const res = await api.patch<Job>(`/jobs/${id}`, job);
  return res.data;
}

export async function deleteJob(id: number): Promise<void> {
  await api.delete(`/jobs/${id}`);
}
