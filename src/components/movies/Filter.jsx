import SearchBar from "../general/SearchBar";
import Input from "../general/Input";
import SelectInput from "../general/SelectInput";
import Tag from "./Tag";
import "./movies.css";

function Filter({
  minYear,
  setMinYear,
  maxYear,
  setMaxYear,
  sort,
  setSort,
  genres,
  setGenres,
  title,
  setTitle,
}) {
  const tags = [
    "action",
    "drama",
    "comedy",
    "biography",
    "romance",
    "thriller",
    "war",
    "history",
    "sport",
    "sci-fi",
    "documentary",
    "crime",
    "fantasy",
  ];

  return (
    <div className="filter">
      <SearchBar title={title} setTitle={setTitle} />
      <div className="filter-inputs">
        <Input
          label="Min Year"
          type="number"
          className="filter-input"
          value={minYear}
          setValue={setMinYear}
        />
        <Input
          label="Max Year"
          type="number"
          className="filter-input"
          value={maxYear}
          setValue={setMaxYear}
        />
      </div>
      <SelectInput
        label="Sort By"
        options={["latest", "oldest", "highestrated", "lowestrated"]}
        className="filter-select"
        value={sort}
        setValue={setSort}
      />
      <ul className="filter-tags">
        {tags.map((tag) => (
          <Tag
            key={tag}
            genre={tag}
            filter={true}
            genres={genres}
            setGenres={setGenres}
          />
        ))}
      </ul>
    </div>
  );
}

export default Filter;
