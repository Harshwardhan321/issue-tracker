import IssueCard from "./IssueCard";

function IssueList({ issues }) {
    if (issues.length === 0) {
        return <p className="message">No issues found.</p>;
    }

    return (
        <div>
            {issues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
            ))}
        </div>
    );
}

export default IssueList;