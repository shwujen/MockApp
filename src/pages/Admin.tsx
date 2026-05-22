import { useAuth } from '../contexts/AuthContext';
import { ShieldCheck } from 'lucide-react';

export default function Admin() {
  const { username } = useAuth();

  return (
    <div className="container fade-in">
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto', marginTop: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--success-color)' }}>
          <ShieldCheck size={64} />
        </div>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>管理員控制台</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          歡迎回來，管理員 {username}。此頁面受到角色型存取控制 (RBAC) 的保護。
        </p>
        
        <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', border: '1px solid var(--success-color)', padding: '1rem', borderRadius: '8px', color: 'var(--text-main)', textAlign: 'left' }}>
          <h3 style={{ color: 'var(--success-color)', marginBottom: '0.5rem' }}>系統狀態</h3>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}>✓ 系統運行正常</li>
            <li style={{ marginBottom: '0.5rem' }}>✓ 資料庫連線穩定</li>
            <li>✓ 備份已完成</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
