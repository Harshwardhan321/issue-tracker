function SearchBar({ value, onChange }) {
    return (
        <input
            className="toolbar-control search-input"
            type="search"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Search by title..."
        />
    );
}

export default SearchBar;