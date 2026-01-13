import { Link } from "react-router-dom";

export default function CityCard({ city, isFavorite, onToggleFavorite }) {
  return (
    <div className="card">
      <Link to={`/city/${city}`}>{city}</Link>
      {onToggleFavorite && (
        <button onClick={onToggleFavorite}>
          {isFavorite ? "⭐" : "☆"}
        </button>
      )}
    </div>
  );
}
