import { useEffect, useState } from "react";
import { createIssue, deleteIssue, getIssues, updateIssue } from "../api/issueApi";
import IssueForm from "../components/IssueForm";
import IssueList from "../components/IssueList";
import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/StatusFilter";

function HomePage() {
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");

    const [status, setStatus] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    function refresh() {
        setRefreshKey((key) => key + 1);
    }

    // Wait 300ms after the last keystroke before searching
    useEffect(() => {
        const timer = setTimeout(() => setSearch(searchInput.trim()), 300);
        return () => clearTimeout(timer);
    }, [searchInput]);

    // Fetch whenever the filter, the search text or the refresh counter changes
    useEffect(() => {
        let cancelled = false;

        getIssues({ status, search })
            .then((data) => {
                if (!cancelled) {
                    setIssues(data);
                    setError("");
                }
            })
            .catch((err) => {
                if (!cancelled) setError(err.message);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [status, search, refreshKey]);

    async function handleCreate(values) {
        await createIssue(values);
        refresh();
    }

    async function handleUpdate(id, values) {
        const updated = await updateIssue(id, values);
        setIssues((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
        refresh();
    }

    async function handleStatusChange(issue, newStatus) {
        setActionError("");
        try {
            const updated = await updateIssue(issue.id, {
                title: issue.title,
                description: issue.description,
                status: newStatus,
                priority: issue.priority,
            });
            setIssues((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
            refresh();
        } catch (err) {
            setActionError(err.message);
        }
    }

    async function handleDelete(id) {
        setActionError("");
        try {
            await deleteIssue(id);
            setIssues((prev) => prev.filter((i) => i.id !== id));
        } catch (err) {
            setActionError(err.message);
        }
    }

    return (
        <>
            <IssueForm onSubmit={handleCreate} submitLabel="Create issue" resetOnSuccess />

            <div className="toolbar">
                <SearchBar value={searchInput} onChange={setSearchInput} />
                <StatusFilter value={status} onChange={setStatus} />
            </div>

            {actionError && <p className="error">{actionError}</p>}
            {loading && <p className="message">Loading issues...</p>}
            {error && <p className="error">{error}</p>}
            {!loading && !error && (
                <IssueList
                    issues={issues}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDelete}
                    onUpdate={handleUpdate}
                />
            )}
        </>
    );
}

export default HomePage;