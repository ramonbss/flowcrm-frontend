import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import ContactsPage from './pages/ContactsPage';
import OrdersPage from './pages/OrdersPage';
import ReportsPage from './pages/ReportsPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-layout">

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="sidebar-brand-icon">⚡</div>
            <span className="sidebar-brand-name">FlowCRM</span>
          </div>

          <nav className="sidebar-nav">
            <span className="sidebar-label">Menu</span>
            <NavLink to="/" end className="nav-link">
              <span className="nav-icon">👤</span> Contacts
            </NavLink>
            <NavLink to="/orders" className="nav-link">
              <span className="nav-icon">📋</span> Orders
            </NavLink>
            <NavLink to="/reports" className="nav-link">
              <span className="nav-icon">📊</span> Reports
            </NavLink>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<ContactsPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

export default App;
