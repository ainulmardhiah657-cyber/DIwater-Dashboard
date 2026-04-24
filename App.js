import React, { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [lastUpdate, setLastUpdate] = useState("-");

  const loadData = async () => {
    try {
      const res = await fetch("http://localhost:5276/api/plc/readwatermeters");
      const json = await res.json();

      setData(json.data);
      setLastUpdate(new Date().toLocaleString());
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const getStatus = () => {
    if (error) return "Connection Error";
    if (!data) return "Loading";
    return "System Normal";
  };

  if (!data && !error) {
    return <div className="loading">Loading DI Water Monitoring System...</div>;
  }

  return (
    <div className="dashboard">
      <header className="header">
        <div className="brand-box">
          <div className="isuzu-logo">ISUZU</div>
          <div>
            <h1>DI Water Monitoring System</h1>
            <p>Industrial Utility Monitoring Dashboard</p>
          </div>
        </div>

        <div className="status-panel">
          <span className={error ? "status-dot red" : "status-dot green"}></span>
          <div>
            <strong>{getStatus()}</strong>
            <small>Last Update: {lastUpdate}</small>
          </div>
        </div>
      </header>

      {error && (
        <div className="alarm-banner">
          ⚠ API Connection Error: {error}
        </div>
      )}

      <section className="overview">
        <div className="section-title">
          <h2>Water Quality Parameters</h2>
          <span>Auto Refresh: 5 seconds</span>
        </div>

        <div className="cards">
          <div className="card">
            <div className="card-top">
              <h3>Twin Bed A Conductivity</h3>
              <span className="tag normal">NORMAL</span>
            </div>
            <p>{data?.twinBedAConductivity ?? "--"}</p>
            <small>µS/cm</small>
          </div>

          <div className="card">
            <div className="card-top">
              <h3>Twin Bed B Conductivity</h3>
              <span className="tag normal">NORMAL</span>
            </div>
            <p>{data?.twinBedBConductivity ?? "--"}</p>
            <small>µS/cm</small>
          </div>

          <div className="card">
            <div className="card-top">
              <h3>Twin Bed B pH</h3>
              <span className="tag normal">NORMAL</span>
            </div>
            <p>{data?.twinBedBPH ?? "--"}</p>
            <small>pH</small>
          </div>

          <div className="card">
            <div className="card-top">
              <h3>Mixed Bed pH</h3>
              <span className="tag normal">NORMAL</span>
            </div>
            <p>{data?.mixedBedPH ?? "--"}</p>
            <small>pH</small>
          </div>
        </div>
      </section>

      <footer>
        ISUZU HICOM Inspired Theme • DI Water Plant Monitoring • React Frontend
      </footer>
    </div>
  );
}