import { Search } from "lucide-react";
import { useHeader } from "../../../context/HeaderContext";
import "../styles/SearchBar.css";

function SearchBar() {
  const { searchQuery, setSearchQuery } = useHeader();

  const handleSearch = (e) => {
    e.preventDefault();

    console.log("Searching for:", searchQuery);
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="search"
        placeholder="Search for products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <button type="submit" aria-label="Search">
        <Search size={21} />
      </button>
    </form>
  );
}

export default SearchBar;
