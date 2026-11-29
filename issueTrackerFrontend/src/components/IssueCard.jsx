import { useState } from "react";
import { Link } from "react-router-dom";
import IssueForm from "./IssueForm";

function IssueCard({ issue, onStatusChange, onDelete, onUpdate }) {
    const [busy, setBusy] = useState(false);
    const [editing, setEditing] = useState(false);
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

    async function handleSave(values) {
        await onUpdate(issue.id, values);
        setEditing(false);
    }

    if (editing) {
        return (
            <IssueForm
                initialValues={{
                    title: issue.title,
                    description: issue.description ?? "",
                    status: issue.status,
                    priority: issue.priority,
                }}
                onSubmit={handleSave}
                onCancel={() => setEditing(false)}
                submitLabel="Save changes"
            />
        );
    }

    return (
        <div className="card">
            <div className="card-header">
                <h3>
                    <Link to={`/issues/${issue.id}`} className="title-link">
                        {issue.title}
                    </Link>
                </h3>
                <div className="card-actions">
                    <button className="secondary-btn" onClick={() => setEditing(true)} disabled={busy}>
                        Edit
                    </button>
                    <button className="delete-btn" onClick={handleDelete} disabled={busy}>
                        Delete
                    </button>
                </div>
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