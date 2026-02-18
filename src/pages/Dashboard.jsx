import { useState, useEffect } from 'react';

const API = process.env.REACT_APP_API || 'http://127.0.0.1:8000';

export default function Dashboard() {
  const [logs, setLogs] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const l = await fetch(`${API}/logs`).then(r => r.json());
        const a = await fetch(`${API}/alerts`).then(r => r.json());
        setLogs(l); setAlerts(a);
      } catch (err) {
        console.error(err);
      }
    };
    getData();
    const interval = setInterval(getData, 5000);
    return () => clearInterval(interval);
  }, []);

  const latest = logs[0] || {};

  return (
    <div>
      <h1 style={{marginBottom: '2rem'}}>System Dashboard</h1>
      <div className="stats-grid">
        <div className="card">
          <h3>Total Logs</h3>
          <p className="stat-val">{logs.length}</p>
        </div>
        <div className="card">
          <h3>Active Alerts</h3>
          <p className="stat-val" style={{color: '#ef4444'}}>{alerts.length}</p>
        </div>
        <div className="card">
          <h3>Latest Temp</h3>
          <p className="stat-val">{latest.temperature || 0}°C</p>
          <small>{latest.device_id}</small>
        </div>
      </div>
    </div>
  );
}