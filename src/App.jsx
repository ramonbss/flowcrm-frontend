import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ContactsPage from './pages/ContactsPage';
import OrdersPage from './pages/OrdersPage';

function App() {
  return (
    <Router>
      <div className="app-container" style={{ maxWidth: '1100px', margin: '0 auto', fontFamily: 'sans-serif' }}>
        {/* Simple shared Navigation Layout */}
        <nav style={{ padding: '1rem', borderBottom: '1px solid #eee', marginBottom: '1rem' }}>
          <h2 style={{ display: 'inline', marginRight: '2rem' }}>FlowCRM</h2>
          <Link to="/" style={{ marginRight: '1rem', textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>Contacts</Link>
          <Link to="/orders" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>Orders</Link>
        </nav>

        {/* Main Routing Area */}
        <main style={{ padding: '0 1rem' }}>
          <Routes>
            <Route path="/" element={<ContactsPage />} />
            <Route path="/orders" element={<OrdersPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
