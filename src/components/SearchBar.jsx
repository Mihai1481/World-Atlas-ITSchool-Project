import "./SearchBar.css";

export default function SearchBar(props) {
  return (
    <input
      type="text"
      className="search-input"
      placeholder="Cauta o tara.."
      //   value={value}
      //   onChange={(e) => onChange(e.target.validationMessage)}
    ></input>
  );
}
