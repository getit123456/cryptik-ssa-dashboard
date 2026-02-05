import { useEffect, useState } from "react";
import { fetchPositions } from "./services/cryptikApi";

function App() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPositions()
      .then((res) => {
        console.log("FINAL API PAYLOAD:", res);

        if (Array.isArray(res?.satellites)) {
          setData(res.satellites);
        } else {
          setData([]);
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch satellite positions");
      });
  }, []);

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: "20px" }}>
      <h1>Cryptik Satellite Positions</h1>

      {data.length === 0 && <p>Loading or no data available…</p>}

      {data.map((sat, i) => (
        <div
          key={i}
          style={{ border: "1px solid #444", padding: "10px", margin: "10px 0" }}
        >
          <p><b>Name:</b> {sat.name ?? "N/A"}</p>
          <p><b>Latitude:</b> {sat.latitude !== null ? sat.latitude : "Not available"}</p>
          <p><b>Longitude:</b> {sat.longitude ?? "N/A"}</p>
          <p><b>Altitude:</b> {sat.altitude ?? "N/A"} km</p>
        </div>
      ))}
    </div>
  );
}

export default App;
