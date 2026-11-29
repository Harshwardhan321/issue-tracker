import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getIssue } from "../api/issueApi";

function IssueDetailPage() {
    const { id } = useParams();
    const [issue, setIssue] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        getIssue(id)
            .then((data) => {
                if (!cancelled) setIssue(data);
            })
            .catch((err) => {
                if (!cancelled) setError(err.message);
            });

        return () => {
            cancelled = true;
        };
    }, [id]);

    if (error) {
        return (
            <>
                <p className="error">{error}</p>
                <Link to="/">← Back to all issues</Link>
            </>
        );
    }

    if (!issue) {
        return <p className="message">Loading issue...</p>;
    }

    return (
        <>
            <Link to="/">← Back to all issues</Link>

            <div className="card detail">
                <h2>{issue.title}</h2>

                <div className="badges">
          <span className={`badge status-${issue.status}`}>
            {issue.status.replace("_", " ")}
          </span>
                    <span className={`badge priority-${issue.priority}`}>{issue.priority}</span>
                </div>

                <h4>Description</h4>
                <p>{issue.description || "No description provided."}</p>

                <p className="date">Issue #{issue.id}</p>
                <p className="date">Created {new Date(issue.createdAt).toLocaleString()}</p>
                <p className="date">Last updated {new Date(issue.updatedAt).toLocaleString()}</p>
            </div>
        </>
    );
}

export default IssueDetailPage;