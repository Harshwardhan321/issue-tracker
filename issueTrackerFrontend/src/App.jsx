import { useEffect, useState } from "react";
import { createIssue, deleteIssue, getIssues, updateIssue } from "./api/issueApi";
import IssueForm from "./components/IssueForm";
import IssueList from "./components/IssueList";
import "./App.css";

function App() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    getIssues()
        .then(setIssues)
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
  }, []);

  async function handleCreate(values) {
    const created = await createIssue(values);
    setIssues((prev) => [created, ...prev]);
  }

  async function handleUpdate(id, values) {
    const updated = await updateIssue(id, values);
    setIssues((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
  }

  async function handleStatusChange(issue, status) {
    setActionError("");
    try {
      const updated = await updateIssue(issue.id, {
        title: issue.title,
        description: issue.description,
        status,
        priority: issue.priority,
      });
      setIssues((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleDelete(id) {
    setActionError("");
    try {
      await deleteIssue(id);
      setIssues((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      setActionError(err.message);
    }
  }

  return (
      <div className="container">
        <h1>Issue Tracker</h1>

        <IssueForm onSubmit={handleCreate} submitLabel="Create issue" resetOnSuccess />

        {actionError && <p className="error">{actionError}</p>}
        {loading && <p className="message">Loading issues...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && (
            <IssueList
                issues={issues}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
            />
        )}
      </div>
  );
}

export default App;