import { useState } from "react";
import axios from "axios";

const API = "http://localhost:8080/api";

export default function App() {
  const [page, setPage] = useState("home");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(localStorage.getItem("email") || "");

  const logout = () => {
    localStorage.clear();
    setToken("");
    setUser("");
    setPage("home");
  };

  return (
    <div style={{ fontFamily: "Arial", minHeight: "100vh", background: "#f3f4f6" }}>
      {/* Navbar */}
      <nav style={{ background: "#0a66c2", padding: "12px 30px",
                    display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 onClick={() => setPage("home")}
            style={{ color: "white", cursor: "pointer", margin: 0, fontSize: "1.5rem" }}>
          💼 JobPortal
        </h1>
        <div style={{ display: "flex", gap: "16px" }}>
          <button onClick={() => setPage("jobs")}
            style={{ background: "transparent", color: "white", border: "1px solid white",
                     padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}>
            Browse Jobs
          </button>
          {token ? (
            <>
              <button onClick={() => setPage("post-job")}
                style={{ background: "white", color: "#0a66c2", border: "none",
                         padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}>
                Post Job
              </button>
              <button onClick={logout}
                style={{ background: "transparent", color: "white", border: "1px solid white",
                         padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setPage("login")}
                style={{ background: "transparent", color: "white", border: "1px solid white",
                         padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}>
                Login
              </button>
              <button onClick={() => setPage("register")}
                style={{ background: "white", color: "#0a66c2", border: "none",
                         padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}>
                Register
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Pages */}
      {page === "home" && <Home setPage={setPage} />}
      {page === "login" && <Login API={API} setToken={setToken} setUser={setUser} setPage={setPage} />}
      {page === "register" && <Register API={API} setToken={setToken} setUser={setUser} setPage={setPage} />}
      {page === "jobs" && <Jobs API={API} token={token} />}
      {page === "post-job" && <PostJob API={API} token={token} setPage={setPage} />}
    </div>
  );
}

function Home({ setPage }) {
  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      <h1 style={{ fontSize: "3rem", color: "#0a66c2" }}>Find Your Dream Job</h1>
      <p style={{ fontSize: "1.2rem", color: "#666", marginBottom: "30px" }}>
        Connect with top companies and opportunities
      </p>
      <button onClick={() => setPage("jobs")}
        style={{ background: "#0a66c2", color: "white", border: "none",
                 padding: "14px 32px", borderRadius: "8px", fontSize: "1.1rem", cursor: "pointer" }}>
        Browse Jobs
      </button>
    </div>
  );
}

function Login({ API, setToken, setUser, setPage }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${API}/auth/login`, form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("email", form.email);
      setToken(res.data.token);
      setUser(form.email);
      setPage("jobs");
    } catch (e) {
      setError(e.response?.data?.error || "Login failed");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "60px auto", background: "white",
                  padding: "32px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
      <h2 style={{ color: "#0a66c2" }}>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input placeholder="Email" value={form.email}
        onChange={e => setForm({...form, email: e.target.value})}
        style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "6px",
                 border: "1px solid #ddd", boxSizing: "border-box" }} />
      <input placeholder="Password" type="password" value={form.password}
        onChange={e => setForm({...form, password: e.target.value})}
        style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "6px",
                 border: "1px solid #ddd", boxSizing: "border-box" }} />
      <button onClick={handleLogin}
        style={{ width: "100%", padding: "12px", background: "#0a66c2", color: "white",
                 border: "none", borderRadius: "6px", fontSize: "1rem", cursor: "pointer", marginTop: "8px" }}>
        Login
      </button>
      <p style={{ textAlign: "center", marginTop: "16px" }}>
        No account? <span onClick={() => setPage("register")}
          style={{ color: "#0a66c2", cursor: "pointer" }}>Register</span>
      </p>
    </div>
  );
}

function Register({ API, setToken, setUser, setPage }) {
  const [form, setForm] = useState({ fullName: "", email: "", password: "", role: "USER" });
  const [error, setError] = useState("");

  const handleRegister = async () => {
    try {
      const res = await axios.post(`${API}/auth/register`, form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("email", form.email);
      setToken(res.data.token);
      setUser(form.email);
      setPage("jobs");
    } catch (e) {
      setError(e.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "60px auto", background: "white",
                  padding: "32px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
      <h2 style={{ color: "#0a66c2" }}>Create Account</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {["fullName", "email", "password"].map(field => (
        <input key={field} placeholder={field} type={field === "password" ? "password" : "text"}
          value={form[field]} onChange={e => setForm({...form, [field]: e.target.value})}
          style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "6px",
                   border: "1px solid #ddd", boxSizing: "border-box" }} />
      ))}
      <select value={form.role} onChange={e => setForm({...form, role: e.target.value})}
        style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "6px", border: "1px solid #ddd" }}>
        <option value="USER">Job Seeker</option>
        <option value="RECRUITER">Recruiter</option>
      </select>
      <button onClick={handleRegister}
        style={{ width: "100%", padding: "12px", background: "#0a66c2", color: "white",
                 border: "none", borderRadius: "6px", fontSize: "1rem", cursor: "pointer", marginTop: "8px" }}>
        Register
      </button>
    </div>
  );
}

function Jobs({ API, token }) {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  const loadJobs = async () => {
    const res = await axios.get(`${API}/jobs/all`);
    setJobs(res.data);
  };

  const searchJobs = async () => {
    const res = await axios.get(`${API}/jobs/search?keyword=${search}`);
    setJobs(res.data);
  };

  useState(() => { loadJobs(); }, []);

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
      <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
        <input placeholder="Search jobs..." value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "1rem" }} />
        <button onClick={searchJobs}
          style={{ padding: "12px 24px", background: "#0a66c2", color: "white",
                   border: "none", borderRadius: "8px", cursor: "pointer" }}>
          Search
        </button>
        <button onClick={loadJobs}
          style={{ padding: "12px 24px", background: "#666", color: "white",
                   border: "none", borderRadius: "8px", cursor: "pointer" }}>
          All
        </button>
      </div>
      {jobs.length === 0 ? (
        <p style={{ textAlign: "center", color: "#666" }}>No jobs found. Be the first to post!</p>
      ) : (
        jobs.map(job => (
          <div key={job.id} style={{ background: "white", padding: "24px", borderRadius: "10px",
                                      marginBottom: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ color: "#0a66c2", margin: "0 0 8px" }}>{job.title}</h3>
            <p style={{ margin: "4px 0", fontWeight: "bold" }}>{job.company}</p>
            <p style={{ margin: "4px 0", color: "#666" }}>📍 {job.location} • {job.jobType}</p>
            <p style={{ margin: "4px 0", color: "#666" }}>💰 {job.salary}</p>
            <p style={{ margin: "8px 0", color: "#444" }}>{job.description?.substring(0, 150)}...</p>
            <p style={{ margin: "4px 0", color: "#666" }}>🛠 {job.skills}</p>
          </div>
        ))
      )}
    </div>
  );
}

function PostJob({ API, token, setPage }) {
  const [form, setForm] = useState({
    title: "", company: "", location: "", description: "",
    jobType: "Full Time", salary: "", skills: "", experience: ""
  });

  const handlePost = async () => {
    try {
      await axios.post(`${API}/jobs/post`, form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Job posted successfully!");
      setPage("jobs");
    } catch (e) {
      alert("Failed to post job. Please login first.");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", background: "white",
                  padding: "32px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
      <h2 style={{ color: "#0a66c2" }}>Post a Job</h2>
      {["title", "company", "location", "salary", "skills", "experience"].map(field => (
        <input key={field} placeholder={field}
          value={form[field]} onChange={e => setForm({...form, [field]: e.target.value})}
          style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "6px",
                   border: "1px solid #ddd", boxSizing: "border-box" }} />
      ))}
      <select value={form.jobType} onChange={e => setForm({...form, jobType: e.target.value})}
        style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "6px", border: "1px solid #ddd" }}>
        <option>Full Time</option>
        <option>Part Time</option>
        <option>Remote</option>
        <option>Internship</option>
      </select>
      <textarea placeholder="Job Description" value={form.description}
        onChange={e => setForm({...form, description: e.target.value})}
        rows={4} style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "6px",
                          border: "1px solid #ddd", boxSizing: "border-box" }} />
      <button onClick={handlePost}
        style={{ width: "100%", padding: "12px", background: "#0a66c2", color: "white",
                 border: "none", borderRadius: "6px", fontSize: "1rem", cursor: "pointer", marginTop: "8px" }}>
        Post Job
      </button>
    </div>
  );
}