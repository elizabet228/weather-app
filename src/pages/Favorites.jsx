import CityCard from "../components/CityCard";

export default function Favorites() {
  const favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

  if (favorites.length === 0) {
    return <div className="container"><p>Brak ulubionych miast</p></div>;
  }

  return (
    <div className="container">
      <h2>Ulubione miasta</h2>
      {favorites.map((city) => (
        <CityCard key={city} city={city} />
      ))}
    </div>
  );
}
