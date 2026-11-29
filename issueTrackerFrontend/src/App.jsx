import { useEffect, useState } from "react";
import { createIssue, getIssues } from "./api/issueApi";
import IssueForm from "./components/IssueForm";
import IssueList from "./components/IssueList";
import "./App.css";

function App() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
      <div className="container">
        <h1>Issue Tracker</h1>

        <IssueForm onSubmit={handleCreate} submitLabel="Create issue" resetOnSuccess />

        {loading && <p className="message">Loading issues...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && <IssueList issues={issues} />}
      </div>
  );
}

export default App;