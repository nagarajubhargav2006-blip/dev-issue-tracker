import { useEffect, useMemo, useState } from 'react';
import './App.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';
const ISSUES_URL = `${API_BASE}/api/issues`;

const STATUS_OPTIONS = ['Open', 'In Progress', 'Resolved'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];

const EMPTY_FORM = {
  title: '',
  description: '',
  status: 'Open',
  priority: 'Medium',
  assignee: '',
  tagsText: '',
};

export default function App() {
  const [issues, setIssues] = useState([]);
  const [summary, setSummary] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [commentForm, setCommentForm] = useState({ author: '', text: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [commentSubmitting, setCommentSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const selectedIssue = useMemo(
    () => issues.find((issue) => issue._id === selectedId) || null,
    [issues, selectedId],
  );

  const filteredIssues = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return issues.filter((issue) => {
      if (statusFilter !== 'All' && issue.status !== statusFilter) return false;
      if (priorityFilter !== 'All' && issue.priority !== priorityFilter) return false;
      if (!q) return true;
      const haystack = [
        issue.title,
        issue.description,
        issue.assignee,
        ...(issue.tags || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [issues, statusFilter, priorityFilter, searchQuery]);

  async function loadDashboard(preferredSelectedId = null) {
    setLoading(true);
    setError('');
    try {
      const [issuesRes, summaryRes] = await Promise.all([
        fetch(ISSUES_URL),
        fetch(`${ISSUES_URL}/summary/status`),
      ]);

      if (!issuesRes.ok) {
        throw new Error(`Failed to load issues (${issuesRes.status})`);
      }

      const issuesData = await issuesRes.json();
      const list = Array.isArray(issuesData) ? issuesData : issuesData.issues || [];
      setIssues(list);

      if (summaryRes.ok) {
        const summaryData = await summaryRes.json();
        setSummary(summaryData);
      }

      setSelectedId((prev) => {
        if (preferredSelectedId && list.some((i) => i._id === preferredSelectedId)) {
          return preferredSelectedId;
        }
        if (prev && list.some((i) => i._id === prev)) {
          return prev;
        }
        return list[0]?._id || null;
      });
    } catch (err) {
      setError(err.message || 'Unable to reach backend API');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  function startCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setNotice('');
    setError('');
  }

  function startEdit(issue) {
    setEditingId(issue._id);
    setSelectedId(issue._id);
    setForm({
      title: issue.title || '',
      description: issue.description || '',
      status: issue.status || 'Open',
      priority: issue.priority || 'Medium',
      assignee: issue.assignee || '',
      tagsText: Array.isArray(issue.tags) ? issue.tags.join(', ') : '',
    });
    setNotice('');
    setError('');
  }

  async function handleIssueSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setNotice('');

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      assignee: form.assignee.trim(),
      tags: form.tagsText
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    try {
      const url = editingId ? `${ISSUES_URL}/${editingId}` : ISSUES_URL;
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const detail = Array.isArray(data.errors)
          ? data.errors.map((item) => item.message).join('; ')
          : data.message;
        throw new Error(detail || `Request failed (${res.status})`);
      }

      const savedId = data._id || data.issue?._id || editingId || null;
      setNotice(editingId ? 'Issue updated.' : 'Issue created.');
      setEditingId(null);
      setForm(EMPTY_FORM);
      await loadDashboard(savedId);
    } catch (err) {
      setError(err.message || 'Could not save issue');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleQuickPatch(issueId, patchFields) {
    setError('');
    setNotice('');
    try {
      const res = await fetch(`${ISSUES_URL}/${issueId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patchFields),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || `Update failed (${res.status})`);
      }
      setNotice('Issue updated.');
      await loadDashboard(issueId);
    } catch (err) {
      setError(err.message || 'Could not update issue');
    }
  }

  async function handleDeleteIssue(issueId) {
    setError('');
    setNotice('');
    try {
      const res = await fetch(`${ISSUES_URL}/${issueId}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || `Delete failed (${res.status})`);
      }
      setNotice('Issue deleted.');
      if (editingId === issueId) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      await loadDashboard();
    } catch (err) {
      setError(err.message || 'Could not delete issue');
    }
  }

  async function handleCommentSubmit(e) {
    e.preventDefault();
    if (!selectedIssue) return;
    setCommentSubmitting(true);
    setError('');
    setNotice('');

    try {
      const res = await fetch(`${ISSUES_URL}/${selectedIssue._id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: commentForm.author.trim(),
          text: commentForm.text.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || `Comment failed (${res.status})`);
      }
      setCommentForm({ author: '', text: '' });
      setNotice('Comment posted.');
      await loadDashboard(selectedIssue._id);
    } catch (err) {
      setError(err.message || 'Could not post comment');
    } finally {
      setCommentSubmitting(false);
    }
  }

  const openCount = summary.Open ?? summary.open ?? issues.filter((i) => i.status === 'Open').length;
  const inProgressCount =
    summary['In Progress'] ??
    summary.inProgress ??
    issues.filter((i) => i.status === 'In Progress').length;
  const resolvedCount =
    summary.Resolved ?? summary.resolved ?? issues.filter((i) => i.status === 'Resolved').length;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <h1>DevIssue Tracker</h1>
          <p className="subtitle">Connected to {API_BASE}</p>
        </div>
        <div className="stats-row">
          <span className="stat-chip">Open: {openCount}</span>
          <span className="stat-chip">In Progress: {inProgressCount}</span>
          <span className="stat-chip">Resolved: {resolvedCount}</span>
          <button type="button" className="btn-primary" onClick={startCreate}>
            + New Issue
          </button>
        </div>
      </header>

      {error && <div className="banner banner-error">{error}</div>}
      {notice && <div className="banner banner-notice">{notice}</div>}

      <section className="filter-bar">
        <input
          type="search"
          placeholder="Search title, description, assignee, or tag..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="All">All Priorities</option>
          {PRIORITY_OPTIONS.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
        <button type="button" onClick={() => loadDashboard(selectedId)}>
          Refresh
        </button>
      </section>

      <main className="main-grid">
        <section className="panel">
          <h2>Issues ({filteredIssues.length})</h2>
          {loading ? (
            <p className="muted">Loading issues...</p>
          ) : filteredIssues.length === 0 ? (
            <p className="muted">No issues match the current filters.</p>
          ) : (
            <ul className="issue-list">
              {filteredIssues.map((issue) => (
                <li
                  key={issue._id}
                  className={`issue-card ${issue._id === selectedId ? 'selected' : ''}`}
                  onClick={() => setSelectedId(issue._id)}
                >
                  <div className="issue-card-top">
                    <strong>{issue.title}</strong>
                    <span className="badge">{issue.status}</span>
                  </div>
                  <div className="issue-meta">
                    <span>Priority: {issue.priority}</span>
                    {issue.assignee && <span>Assignee: {issue.assignee}</span>}
                    <span>Comments: {issue.comments?.length || 0}</span>
                  </div>
                  {Array.isArray(issue.tags) && issue.tags.length > 0 && (
                    <div className="tags-row">
                      {issue.tags.map((tag) => (
                        <span key={tag} className="tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel detail-col">
          <div className="card">
            <h2>{editingId ? 'Edit Issue' : 'Create Issue'}</h2>
            <form onSubmit={handleIssueSubmit} className="stack-form">
              <label>
                Title *
                <input
                  type="text"
                  required
                  maxLength={200}
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Short summary of the bug or task"
                />
              </label>

              <label>
                Description *
                <textarea
                  required
                  rows={3}
                  maxLength={10000}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Steps to reproduce, expected vs. actual behavior..."
                />
              </label>

              <div className="two-col">
                <label>
                  Status
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Priority
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  >
                    {PRIORITY_OPTIONS.map((priority) => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="two-col">
                <label>
                  Assignee
                  <input
                    type="text"
                    value={form.assignee}
                    onChange={(e) => setForm({ ...form, assignee: e.target.value })}
                    placeholder="e.g. Bhargav"
                  />
                </label>

                <label>
                  Tags (comma-separated)
                  <input
                    type="text"
                    value={form.tagsText}
                    onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                    placeholder="backend, api, urgent"
                  />
                </label>
              </div>

              <div className="actions-row">
                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting
                    ? 'Saving...'
                    : editingId
                      ? 'Save Changes'
                      : 'Create Issue'}
                </button>
                {editingId && (
                  <button type="button" onClick={startCreate}>
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="card">
            <h2>Issue Details & Comments</h2>
            {!selectedIssue ? (
              <p className="muted">Select an issue on the left to inspect or comment.</p>
            ) : (
              <div>
                <div className="detail-header">
                  <h3>{selectedIssue.title}</h3>
                  <div className="actions-row">
                    <button type="button" onClick={() => startEdit(selectedIssue)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleDeleteIssue(selectedIssue._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <p className="detail-description">{selectedIssue.description}</p>

                <div className="two-col">
                  <label>
                    Quick Status
                    <select
                      value={selectedIssue.status}
                      onChange={(e) =>
                        handleQuickPatch(selectedIssue._id, { status: e.target.value })
                      }
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Quick Priority
                    <select
                      value={selectedIssue.priority}
                      onChange={(e) =>
                        handleQuickPatch(selectedIssue._id, { priority: e.target.value })
                      }
                    >
                      {PRIORITY_OPTIONS.map((priority) => (
                        <option key={priority} value={priority}>
                          {priority}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <p className="muted small-meta">
                  Assignee: {selectedIssue.assignee || 'Unassigned'} • ID: {selectedIssue._id}
                </p>

                <div className="comments-section">
                  <h4>Comments ({selectedIssue.comments?.length || 0})</h4>
                  {selectedIssue.comments?.length ? (
                    <ul className="comments-list">
                      {selectedIssue.comments.map((comment) => (
                        <li key={comment._id} className="comment-item">
                          <div className="comment-head">
                            <strong>{comment.author}</strong>
                            <span>
                              {comment.createdAt
                                ? new Date(comment.createdAt).toLocaleString()
                                : ''}
                            </span>
                          </div>
                          <p>{comment.text}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="muted">No comments yet.</p>
                  )}

                  <form onSubmit={handleCommentSubmit} className="stack-form">
                    <input
                      type="text"
                      required
                      placeholder="Your name (author)"
                      value={commentForm.author}
                      onChange={(e) =>
                        setCommentForm({ ...commentForm, author: e.target.value })
                      }
                    />
                    <textarea
                      required
                      rows={2}
                      placeholder="Write a comment..."
                      value={commentForm.text}
                      onChange={(e) =>
                        setCommentForm({ ...commentForm, text: e.target.value })
                      }
                    />
                    <button type="submit" disabled={commentSubmitting}>
                      {commentSubmitting ? 'Posting...' : 'Add Comment'}
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}