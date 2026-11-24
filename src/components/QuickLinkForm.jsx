import { useState } from "react";

const QuickLinkForm = ({ onAdd, onSave }) => {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const newLink = {
      id: Date.now(),
      name: name,
      url: url,
    };

    onAdd(newLink);

    onSave();
  };

  return (
    <form className="add-link-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="url"
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
      />

      <button type="submit">Save</button>
    </form>
  );
};

export default QuickLinkForm;
