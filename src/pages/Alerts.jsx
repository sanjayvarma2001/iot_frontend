import { useState, useEffect } from 'react';

const API = process.env.REACT_APP_API || 'http://127.0.0.1:8000';

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch(`${API}/alerts`).then(r => r.json()).then(setAlerts).catch(console.error);
  }, []);

  return (
    <div className="card">
      <h2>Critical Alerts History</h2>
      <table>
        <thead>
          <tr><th>Time</th><th>Device</th><th>Alert Message</th><th>Value</th><th>Status</th></tr>
        </thead>
        <tbody>
          {alerts.map((a, i) => (
            <tr key={i} className="row-alert">
              <td>{new Date(a.timestamp).toLocaleString()}</td>
              <td>{a.device_id}</td>
              <td>{a.alert}</td>
              <td>{a.actual_data}°C</td>
              <td>Critical</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}