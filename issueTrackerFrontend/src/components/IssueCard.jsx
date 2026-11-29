import { useState } from "react";

function IssueCard({ issue, onStatusChange, onDelete }) {
    const [busy, setBusy] = useState(false);
    const created = new Date(issue.createdAt).toLocaleString();

    async function handleStatus(event) {
        setBusy(true);
        await onStatusChange(issue, event.target.value);
        setBusy(false);
    }

    async function handleDelete() {
        if (!window.confirm(`Delete "${issue.title}"?`)) return;
        setBusy(true);
        await onDelete(issue.id);
        setBusy(false);
    }

    return (
        <div className="card">
            <div className="card-header">
                <h3>{issue.title}</h3>
                <button className="delete-btn" onClick={handleDelete} disabled={busy}>
                    Delete
                </button>
            </div>

            {issue.description && <p>{issue.description}</p>}

            <div className="badges">
                <select
                    className={`badge status-select status-${issue.status}`}
                    value={issue.status}
                    onChange={handleStatus}
                    disabled={busy}
                >
                    <option value="OPEN">Open</option>
                    <option value="IN_PROGRESS">In progress</option>
                    <option value="CLOSED">Closed</option>
                </select>
                <span className={`badge priority-${issue.priority}`}>{issue.priority}</span>
                <span className="date">Created {created}</span>
            </div>
        </div>
    );
}

export default IssueCard;