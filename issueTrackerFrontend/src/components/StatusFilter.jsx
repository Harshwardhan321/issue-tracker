function StatusFilter({ value, onChange }) {
    return (
        <select
            className="toolbar-control"
            value={value}
            onChange={(event) => onChange(event.target.value)}
        >
            <option value="">All statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In progress</option>
            <option value="CLOSED">Closed</option>
        </select>
    );
}

export default StatusFilter;