import IssueCard from "./IssueCard";

function IssueList({ issues, onStatusChange, onDelete, onUpdate }) {
    if (issues.length === 0) {
        return <p className="message">No issues found.</p>;
    }

    return (
        <div>
            {issues.map((issue) => (
                <IssueCard
                    key={issue.id}
                    issue={issue}
                    onStatusChange={onStatusChange}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                />
            ))}
        </div>
    );
}

export default IssueList;