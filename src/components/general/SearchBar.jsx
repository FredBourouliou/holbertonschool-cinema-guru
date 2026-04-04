import "./general.css";

function SearchBar({ title, setTitle }) {
  const handleInput = (e) => {
    setTitle(e.target.value);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search..."
        value={title}
        onChange={handleInput}
      />
    </div>
  );
}

export default SearchBar;
