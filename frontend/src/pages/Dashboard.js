import React, { useEffect, useState } from "react";
import API from "../api";

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const [taskStats, setTaskStats] = useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    pending: 0,
  });
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [profileRes, tasksRes] = await Promise.all([
          API.get("/users/me"),
          API.get("/tasks"),
        ]);

        setProfile(profileRes.data);

        const tasks = tasksRes.data || [];
        const completed = tasks.filter((t) => t.status === "completed").length;
        const inProgress = tasks.filter(
          (t) => t.status === "in-progress"
        ).length;
        const pending = tasks.filter((t) => t.status === "pending").length;

        setTaskStats({
          total: tasks.length,
          completed,
          inProgress,
          pending,
        });

        setRecentTasks(tasks.slice(0, 4));
      } catch (error) {
        console.error("Dashboard error", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="page-shell">
        <div className="container page-inner">
          <div className="skeleton-card mb-3" />
          <div className="skeleton-row">
            <div className="skeleton-card flex-1" />
            <div className="skeleton-card flex-1" />
            <div className="skeleton-card flex-1" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell page-shell-light">
      <div className="container page-inner">
        {/* Page header */}
        <div className="d-flex flex-wrap align-items-center justify-content-between mb-4">
          <div>
            <h1 className="page-title mb-1">Dashboard</h1>
            <p className="page-subtitle mb-0">
              Overview of your productivity and recent tasks.
            </p>
          </div>
          <div className="d-none d-md-flex align-items-center gap-2">
            <span className="badge rounded-pill bg-primary-subtle text-primary-emphasis px-3 py-2">
              <i className="bi bi-lightning-charge-fill me-1"></i>
              Stay organized today
            </span>
          </div>
        </div>

        {/* Welcome card */}
        {profile && (
          <div className="card glass-card mb-4">
            <div className="card-body d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div className="d-flex align-items-center gap-3">
                <div className="avatar-circle">
                  {profile.name?.charAt(0)?.toUpperCase() ||
                    profile.email?.charAt(0)?.toUpperCase()}
                </div>
                <div>
                  <h5 className="mb-1 fw-semibold">
                    Welcome back, {profile.name}
                  </h5>
                  <p className="mb-0 text-muted small">
                    Email: {profile.email}
                  </p>
                </div>
              </div>
              <div className="d-flex flex-wrap gap-2">
                <span className="badge bg-primary-soft">
                  <span className="status-dot status-dot-primary me-1"></span>
                  {taskStats.total} tasks in total
                </span>
                <span className="badge bg-success-soft">
                  <span className="status-dot status-dot-success me-1"></span>
                  {taskStats.completed} completed
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Stats cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-3 col-sm-6">
            <div className="card stat-card stat-card-primary">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="stat-label">Total Tasks</span>
                  <i className="bi bi-list-task stat-icon"></i>
                </div>
                <div className="stat-value">{taskStats.total}</div>
                <div className="stat-foot text-white-50 small">
                  All tasks in your workspace
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="card stat-card stat-card-success">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="stat-label">Completed</span>
                  <i className="bi bi-check2-circle stat-icon"></i>
                </div>
                <div className="stat-value">{taskStats.completed}</div>
                <div className="stat-foot text-white-50 small">
                  Finished tasks
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="card stat-card stat-card-warning">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="stat-label">In Progress</span>
                  <i className="bi bi-hourglass-split stat-icon"></i>
                </div>
                <div className="stat-value">{taskStats.inProgress}</div>
                <div className="stat-foot text-white-50 small">
                  Currently being worked on
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="card stat-card stat-card-secondary">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="stat-label">Pending</span>
                  <i className="bi bi-circle stat-icon"></i>
                </div>
                <div className="stat-value">{taskStats.pending}</div>
                <div className="stat-foot text-white-50 small">
                  Yet to be started
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent tasks */}
        <div className="row">
          <div className="col-lg-7 mb-3 mb-lg-0">
            <div className="card glass-card h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="card-title mb-0">Recent Tasks</h5>
                  <span className="badge bg-secondary-soft text-muted small">
                    <i className="bi bi-clock-history me-1" />
                    Last {recentTasks.length || 0} created
                  </span>
                </div>
                {recentTasks.length === 0 ? (
                  <p className="text-muted mb-0 small">
                    No tasks yet. Create your first one on the Tasks page.
                  </p>
                ) : (
                  <ul className="list-group list-group-flush custom-list-group">
                    {recentTasks.map((task) => (
                      <li
                        key={task._id}
                        className="list-group-item d-flex justify-content-between align-items-start"
                      >
                        <div className="me-3">
                          <h6 className="mb-1">{task.title}</h6>
                          {task.description && (
                            <p className="mb-1 text-muted small text-truncate-2">
                              {task.description}
                            </p>
                          )}
                          <span className={`status-pill status-${task.status}`}>
                            {task.status === "in-progress"
                              ? "In Progress"
                              : task.status.charAt(0).toUpperCase() +
                                task.status.slice(1)}
                          </span>
                        </div>
                        <small className="text-muted">
                          {new Date(task.createdAt).toLocaleDateString()}
                        </small>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card glass-card h-100">
              <div className="card-body">
                <h5 className="card-title mb-3">Focus tips</h5>
                <ul className="list-unstyled small mb-0">
                  <li className="d-flex mb-2">
                    <i className="bi bi-check2-circle text-success me-2 mt-1"></i>
                    <span>Create a clear title and description for each task.</span>
                  </li>
                  <li className="d-flex mb-2">
                    <i className="bi bi-hourglass-split text-warning me-2 mt-1"></i>
                    <span>Move tasks to “In Progress” when you start working.</span>
                  </li>
                  <li className="d-flex mb-2">
                    <i className="bi bi-stars text-primary me-2 mt-1"></i>
                    <span>Mark tasks as “Completed” to track your progress.</span>
                  </li>
                  <li className="d-flex">
                    <i className="bi bi-funnel text-info me-2 mt-1"></i>
                    <span>Use filters on the Tasks page to quickly find items.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;