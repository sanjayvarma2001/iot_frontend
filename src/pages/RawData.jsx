import { useState, useEffect } from 'react';

const API = process.env.REACT_APP_API || 'http://127.0.0.1:8000';

export default function RawData() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch(`${API}/logs`).then(r => r.json()).then(setLogs).catch(console.error);
  }, []);

  return (
    <div className="card">
      <h2>Full Sensor History</h2>
      <table>
        <thead>
          <tr><th>Timestamp</th><th>Device ID</th><th>Temp</th><th>Humidity</th><th>Voltage</th></tr>
        </thead>
        <tbody>
          {logs.map((l, i) => (
            <tr key={i}>
              <td>{new Date(l.timestamp).toLocaleString()}</td>
              <td>{l.device_id}</td>
              <td>{l.temperature}°C</td>
              <td>{l.humidity}%</td>
              <td>{l.voltage}V</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}