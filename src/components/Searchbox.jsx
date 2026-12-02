const Searchbox = () => {
  return (
    <form
      className="search-form"
      action="https://www.google.com/search"
      method="GET"
    >
      <input
        type="text"
        name="q"
        autoComplete="off"
        placeholder="Search anything"
        className="search-input"
      />
    </form>
  );
};

export default Searchbox;
