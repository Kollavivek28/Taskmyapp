import React, { useEffect, useState } from "react";
import API from "../api";

const emptyTask = { title: "", description: "", status: "pending" };

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyTask);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/tasks", {
        params: { search, status: statusFilter },
      });
      setTasks(data || []);
    } catch (err) {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, statusFilter]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title) {
      setError("Title is required");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await API.put(`/tasks/${editingId}`, form);
      } else {
        await API.post("/tasks", form);
      }
      setForm(emptyTask);
      setEditingId(null);
      fetchTasks();
    } catch (err) {
      setError("Failed to save task");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      status: task.status,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError("Failed to delete task");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyTask);
  };

  return (
    <div className="page-shell page-shell-light">
      <div className="container page-inner">
        {/* Header */}
        <div className="d-flex flex-wrap align-items-center justify-content-between mb-4">
          <div>
            <h1 className="page-title mb-1">Tasks</h1>
            <p className="page-subtitle mb-0">
              Create, organize, and track all your tasks in one place.
            </p>
          </div>
          <div className="d-none d-md-flex align-items-center gap-2">
            <span className="badge bg-primary-soft small">
              <i className="bi bi-plus-circle me-1" />
              Add tasks and keep your day structured
            </span>
          </div>
        </div>

        {/* Create / Edit Form */}
        <div className="card glass-card mb-4">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="card-title mb-0">
                {editingId ? "Edit Task" : "Add New Task"}
              </h5>
              {editingId && (
                <span className="badge bg-warning-soft text-warning-emphasis small">
                  <i className="bi bi-pencil-square me-1"></i>Editing mode
                </span>
              )}
            </div>
            {error && (
              <div className="alert alert-danger py-2" role="alert">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label fw-semibold">Title</label>
                <input
                  name="title"
                  className="form-control"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Finish React assignment"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  name="description"
                  className="form-control"
                  rows="3"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Add more details, context, or checklist items..."
                />
              </div>

              <div className="row g-3 align-items-end">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Status</label>
                  <select
                    name="status"
                    className="form-select"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div className="col-md-8 d-flex gap-2 justify-content-end">
                  <button
                    className="btn btn-primary auth-btn px-4"
                    disabled={saving}
                    type="submit"
                  >
                    {saving
                      ? editingId
                        ? "Updating..."
                        : "Creating..."
                      : editingId
                      ? "Update Task"
                      : "Create Task"}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary px-4"
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="card glass-card mb-3">
          <div className="card-body">
            <div className="row g-3 align-items-center">
              <div className="col-md-6">
                <label className="form-label text-muted small mb-1">
                  Search
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0">
                    <i className="bi bi-search" />
                  </span>
                  <input
                    className="form-control border-start-0"
                    placeholder="Search by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-3">
                <label className="form-label text-muted small mb-1">
                  Status
                </label>
                <select
                  className="form-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="col-md-3 text-md-end">
                <label className="form-label text-muted small mb-1 d-block">
                  Quick filters
                </label>
                <div className="btn-group btn-group-sm" role="group">
                  <button
                    type="button"
                    className={`btn btn-outline-secondary ${
                      statusFilter === "all" ? "active" : ""
                    }`}
                    onClick={() => setStatusFilter("all")}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    className={`btn btn-outline-secondary ${
                      statusFilter === "pending" ? "active" : ""
                    }`}
                    onClick={() => setStatusFilter("pending")}
                  >
                    Pending
                  </button>
                  <button
                    type="button"
                    className={`btn btn-outline-secondary ${
                      statusFilter === "completed" ? "active" : ""
                    }`}
                    onClick={() => setStatusFilter("completed")}
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* List */}
        <div className="card glass-card">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="card-title mb-0">Your Tasks</h5>
              <span className="badge bg-secondary-soft text-muted small">
                {tasks.length} item(s)
              </span>
            </div>

            {loading ? (
              <p className="text-muted mb-0">Loading tasks...</p>
            ) : tasks.length === 0 ? (
              <div className="text-center py-4">
                <i className="bi bi-inboxes text-muted fs-1 mb-2 d-block" />
                <p className="mb-1 fw-semibold">No tasks found</p>
                <p className="text-muted small mb-0">
                  Try adjusting filters or create a new task above.
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle custom-table mb-0">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th className="d-none d-md-table-cell">Description</th>
                      <th>Status</th>
                      <th className="d-none d-lg-table-cell">Created</th>
                      <th style={{ width: 150 }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((task) => (
                      <tr key={task._id}>
                        <td>
                          <div className="fw-semibold">{task.title}</div>
                        </td>
                        <td className="d-none d-md-table-cell">
                          <span className="text-muted small text-truncate-2">
                            {task.description || "—"}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`status-pill status-${task.status}`}
                          >
                            {task.status === "in-progress"
                              ? "In Progress"
                              : task.status.charAt(0).toUpperCase() +
                                task.status.slice(1)}
                          </span>
                        </td>
                        <td className="d-none d-lg-table-cell text-muted small">
                          {new Date(task.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-primary me-2"
                            onClick={() => handleEdit(task)}
                          >
                            <i className="bi bi-pencil-square me-1" />
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(task._id)}
                          >
                            <i className="bi bi-trash me-1" />
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;