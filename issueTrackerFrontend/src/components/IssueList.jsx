import IssueCard from "./IssueCard";

function IssueList({ issues, onStatusChange, onDelete }) {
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
                />
            ))}
        </div>
    );
}

export default IssueList;