import React, { useEffect, useState } from "react";
import {
  getJobs,
  addJob,
  updateJob,
  deleteJob,
} from "./services/api";

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    company: "",
    position: "",
    status: "Applied",
    location: "",
    salary: "",
    jobLink: "",
    notes: "",
  };

  const [form, setForm] = useState(emptyForm);

  // Fetch jobs from MongoDB through the backend
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await getJobs();
      setJobs(response.data.data);
      setError("");
    } catch (err) {
      setError("Unable to load applications. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update an application
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateJob(editingId, form);
      } else {
        await addJob(form);
      }

      setForm(emptyForm);
      setEditingId(null);
      fetchJobs();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong.");
    }
  };

  // Edit application
  const handleEdit = (job) => {
    setForm({
      company: job.company || "",
      position: job.position || "",
      status: job.status || "Applied",
      location: job.location || "",
      salary: job.salary || "",
      jobLink: job.jobLink || "",
      notes: job.notes || "",
    });

    setEditingId(job._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete application
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      await deleteJob(id);
      fetchJobs();
    } catch (err) {
      alert("Unable to delete application.");
    }
  };

  // Dashboard statistics
  const countByStatus = (status) =>
    jobs.filter((job) => job.status === status).length;

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.position.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || job.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <div className="brand-icon">J</div>
          <div>
            <h1>JobTrack</h1>
            <p>Your career journey, organized.</p>
          </div>
        </div>
        <span className="header-tag">JOB APPLICATION MANAGER</span>
      </header>

      <main>
        <section className="welcome">
          <p className="eyebrow">YOUR CAREER DASHBOARD</p>
          <h2>Keep your career moving forward.</h2>
          <p>Track every opportunity, stay organized, and take control of your job search.</p>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span>Total Applications</span>
            <h2>{jobs.length}</h2>
            <small>All tracked opportunities</small>
          </div>

          <div className="stat-card">
            <span>Applied</span>
            <h2>{countByStatus("Applied")}</h2>
            <small>Applications submitted</small>
          </div>

          <div className="stat-card">
            <span>Interviews</span>
            <h2>{countByStatus("Interview")}</h2>
            <small>Interview opportunities</small>
          </div>

          <div className="stat-card">
            <span>Selected</span>
            <h2>{countByStatus("Selected")}</h2>
            <small>Successful applications</small>
          </div>

          <div className="stat-card">
            <span>Rejected</span>
            <h2>{countByStatus("Rejected")}</h2>
            <small>Closed applications</small>
          </div>
        </section>

        <section className="content-grid">
          <div className="form-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">OPPORTUNITY DETAILS</p>
                <h2>{editingId ? "Edit Application" : "Add New Application"}</h2>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Company Name *
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="e.g. Google"
                  required
                />
              </label>

              <label>
                Job Position *
                <input
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineer"
                  required
                />
              </label>

              <div className="form-row">
                <label>
                  Status
                  <select name="status" value={form.status} onChange={handleChange}>
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Selected</option>
                    <option>Rejected</option>
                  </select>
                </label>

                <label>
                  Location
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="e.g. Bangalore"
                  />
                </label>
              </div>

              <label>
                Salary
                <input
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                  placeholder="e.g. 6 LPA"
                />
              </label>

              <label>
                Job Link
                <input
                  name="jobLink"
                  type="url"
                  value={form.jobLink}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </label>

              <label>
                Notes
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Add interview details or reminders..."
                  rows="3"
                />
              </label>

              <button className="primary-btn" type="submit">
                {editingId ? "Update Application" : "+ Add Application"}
              </button>

              {editingId && (
                <button
                  className="cancel-btn"
                  type="button"
                  onClick={() => {
                    setForm(emptyForm);
                    setEditingId(null);
                  }}
                >
                  Cancel Editing
                </button>
              )}
            </form>
          </div>

          <div className="applications-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR OPPORTUNITIES</p>
                <h2>Applications</h2>
              </div>
              <span className="application-count">{jobs.length} Total</span>
            </div>

            <div className="toolbar">
              <input
                type="text"
                placeholder="Search company or position..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option>All</option>
                <option>Applied</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>
            </div>

            {loading ? (
              <p className="message">Loading applications...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : filteredJobs.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No applications found</h3>
                <p>Add your first application or change your search filter.</p>
              </div>
            ) : (
              <div className="job-list">
                {filteredJobs.map((job) => (
                  <article className="job-item" key={job._id}>
                    <div className="job-top">
                      <div className="company-icon">
                        {job.company.charAt(0).toUpperCase()}
                      </div>

                      <div className="job-info">
                        <h3>{job.position}</h3>
                        <p>{job.company}</p>
                      </div>

                      <span className={`status ${job.status.toLowerCase()}`}>
                        {job.status}
                      </span>
                    </div>

                    <div className="job-details">
                      {job.location && <span>📍 {job.location}</span>}
                      {job.salary && <span>💰 {job.salary}</span>}
                      <span>
                        📅 {new Date(job.dateApplied).toLocaleDateString()}
                      </span>
                    </div>

                    {job.notes && <p className="job-notes">{job.notes}</p>}

                    <div className="job-actions">
                      {job.jobLink && (
                        <a href={job.jobLink} target="_blank" rel="noreferrer">
                          View Job ↗
                        </a>
                      )}

                      <button onClick={() => handleEdit(job)}>Edit</button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(job._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer>
        <p>JobTrack © 2026 · Organize your journey. Own your future.</p>
      </footer>
    </div>
  );
}

export default App;
