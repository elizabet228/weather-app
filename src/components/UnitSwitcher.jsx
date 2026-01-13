import { useState, useEffect } from "react";

export default function UnitSwitcher() {
  const [unit, setUnit] = useState(localStorage.getItem("unit") || "metric");

  useEffect(() => {
    localStorage.setItem("unit", unit);
  }, [unit]);

  return (
    <select value={unit} onChange={(e) => setUnit(e.target.value)}>
      <option value="metric">C</option>
      <option value="imperial">F</option>
      <option value="standard">K</option>
    </select>
  );
}
