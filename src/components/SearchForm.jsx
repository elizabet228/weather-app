import { useState } from "react";

export default function SearchForm({ onSearch }) {
  const [city, setCity] = useState("");

  function submit(e) {
    e.preventDefault();
    if (city) onSearch(city);
    setCity("");
  }

  return (
    <form onSubmit={submit}>
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Miasto"
      />
      <button>Szukaj</button>
    </form>
  );
}
