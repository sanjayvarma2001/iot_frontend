import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Alerts from './pages/Alerts';
import RawData from './pages/RawData';
import './App.css';

function App() {
  return (
    <Router>
      <div className="layout">
        <nav className="navbar">
          <NavLink to="/" className="nav-link">Dashboard</NavLink>
          <NavLink to="/alerts" className="nav-link">Alerts</NavLink>
          <NavLink to="/raw" className="nav-link">Raw Data</NavLink>
        </nav>
        <main className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/raw" element={<RawData />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
export default App;