import { useEffect, useState } from "react";
import { getIssues } from "./api/issueApi";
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

  return (
      <div className="container">
        <h1>Issue Tracker</h1>

        {loading && <p className="message">Loading issues...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && <IssueList issues={issues} />}
      </div>
  );
}

export default App;