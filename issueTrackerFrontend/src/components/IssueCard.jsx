function IssueCard({ issue }) {
    const created = new Date(issue.createdAt).toLocaleString();

    return (
        <div className="card">
            <h3>{issue.title}</h3>
            {issue.description && <p>{issue.description}</p>}
            <div className="badges">
        <span className={`badge status-${issue.status}`}>
          {issue.status.replace("_", " ")}
        </span>
                <span className={`badge priority-${issue.priority}`}>
          {issue.priority}
        </span>
                <span className="date">Created {created}</span>
            </div>
        </div>
    );
}

export default IssueCard;