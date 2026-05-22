import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Settings } from 'lucide-react';

export default function DevPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { logout } = useAuth();
  const [loginScenario, setLoginScenario] = useState('success');
  const [meScenario, setMeScenario] = useState('success');
  const [productsScenario, setProductsScenario] = useState('success');
  const [delay, setDelay] = useState('0');

  useEffect(() => {
    setLoginScenario(localStorage.getItem('msw_scenario_login') || 'success');
    setMeScenario(localStorage.getItem('msw_scenario_me') || 'success');
    setProductsScenario(localStorage.getItem('msw_scenario_products') || 'success');
    setDelay(localStorage.getItem('msw_delay') || '0');
  }, []);

  const handleLoginScenario = (val: string) => {
    setLoginScenario(val);
    localStorage.setItem('msw_scenario_login', val);
  };

  const handleMeScenario = (val: string) => {
    setMeScenario(val);
    localStorage.setItem('msw_scenario_me', val);
  };

  const handleProductsScenario = (val: string) => {
    setProductsScenario(val);
    localStorage.setItem('msw_scenario_products', val);
  };

  const handleDelay = (val: string) => {
    setDelay(val);
    localStorage.setItem('msw_delay', val);
  };

  const handleClearToken = () => {
    logout();
    alert('Token 已清除');
  };

  if (import.meta.env.VITE_USE_MSW !== 'true') return null;

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
      {isOpen && (
        <div className="glass-panel dev-panel" style={{ position: 'relative', bottom: '10px', right: '0', padding: '1rem', backgroundColor: 'rgba(15, 23, 42, 0.95)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
            <h3 style={{ margin: 0 }}>手動測試面板 (Dev Only)</h3>
            <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.2rem' }}>×</button>
          </div>
          
          <div className="dev-panel-section">
            <label>API 延遲秒數</label>
            <select value={delay} onChange={(e) => handleDelay(e.target.value)}>
              <option value="0">0s (無延遲)</option>
              <option value="0.5">0.5s</option>
              <option value="1">1.0s</option>
            </select>
          </div>

          <div className="dev-panel-section">
            <label>POST /api/login</label>
            <select value={loginScenario} onChange={(e) => handleLoginScenario(e.target.value)}>
              <option value="success">Success</option>
              <option value="invalid_password">Invalid Password</option>
              <option value="email_not_found">Email Not Found</option>
              <option value="server_error">Server Error (500)</option>
            </select>
          </div>

          <div className="dev-panel-section">
            <label>GET /api/me</label>
            <select value={meScenario} onChange={(e) => handleMeScenario(e.target.value)}>
              <option value="success">Success</option>
              <option value="token_expired">Token Expired (401)</option>
              <option value="server_error">Server Error (500)</option>
            </select>
          </div>

          <div className="dev-panel-section">
            <label>GET /api/products</label>
            <select value={productsScenario} onChange={(e) => handleProductsScenario(e.target.value)}>
              <option value="success">Success</option>
              <option value="server_error">Server Error (500)</option>
            </select>
          </div>

          <button className="btn btn-danger" onClick={handleClearToken} style={{ width: '100%', marginTop: '0.5rem', padding: '0.5rem' }}>
            清除 Token
          </button>
        </div>
      )}
      
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="btn"
          style={{ borderRadius: '50%', width: '50px', height: '50px', padding: 0, boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}
        >
          <Settings size={24} />
        </button>
      )}
    </div>
  );
}
