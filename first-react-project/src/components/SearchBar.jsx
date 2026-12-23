function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search by name or course..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {searchQuery && (
        <button onClick={() => onSearchChange("")}>Clear</button>
      )}
    </div>
  );
}

export default SearchBar;