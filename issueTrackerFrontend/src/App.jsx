import { useEffect, useState } from "react";
import { getIssues } from "./api/issueApi";

function App() {
  const [issues, setIssues] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getIssues()
        .then(setIssues)
        .catch((err) => setError(err.message));
  }, []);

  if (error) return <p>Error: {error}</p>;

  return (
      <div>
        <h1>Issue Tracker</h1>
        <p>Issues from backend: {issues.length}</p>
        <ul>
          {issues.map((issue) => (
              <li key={issue.id}>
                {issue.title} ({issue.status})
              </li>
          ))}
        </ul>
      </div>
  );
}

export default App;