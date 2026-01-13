import { useState, useEffect } from "react";
import CityCard from "../components/CityCard";
import SearchForm from "../components/SearchForm";

export default function Home() {
  
  const [cities, setCities] = useState([
    "Wroclaw",
    "Prague",
    "Paris",
    "London",
    "Rome",
  ]);

  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  function addCity(city) {
    if (!cities.includes(city)) {
      setCities([...cities, city]);
    }
  }

  function toggleFavorite(city) {
    if (favorites.includes(city)) {
      setFavorites(favorites.filter((c) => c !== city));
    } else {
      setFavorites([...favorites, city]);
    }
  }

  return (
    <div className="container">
      <SearchForm onSearch={addCity} />
      {cities.map((city) => (
        <CityCard
          key={city}
          city={city}
          isFavorite={favorites.includes(city)}
          onToggleFavorite={() => toggleFavorite(city)}
        />
      ))}
    </div>
  );
}
