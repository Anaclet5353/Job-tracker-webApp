"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteJob = exports.updateJob = exports.createJob = exports.getJobById = exports.getJobs = exports.register = exports.login = exports.api = void 0;
const axios_1 = __importDefault(require("axios"));
// Create axios instance with no baseURL (React proxy will forward requests)
exports.api = axios_1.default.create({});
// ===== Users (auth is mocked) =====
async function login(username, password) {
    const res = await exports.api.get(`/users?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`);
    return res.data[0] ?? null;
}
exports.login = login;
async function register(username, password) {
    const user = { username, password };
    const res = await exports.api.post("/users", user);
    return res.data;
}
exports.register = register;
// ===== Jobs =====
async function getJobs(userId) {
    const res = await exports.api.get(`/jobs?userId=${userId}`);
    return res.data;
}
exports.getJobs = getJobs;
async function getJobById(id) {
    const res = await exports.api.get(`/jobs/${id}`);
    return res.data;
}
exports.getJobById = getJobById;
async function createJob(job) {
    const res = await exports.api.post("/jobs", job);
    return res.data;
}
exports.createJob = createJob;
async function updateJob(id, job) {
    const res = await exports.api.patch(`/jobs/${id}`, job);
    return res.data;
}
exports.updateJob = updateJob;
async function deleteJob(id) {
    await exports.api.delete(`/jobs/${id}`);
}
exports.deleteJob = deleteJob;
