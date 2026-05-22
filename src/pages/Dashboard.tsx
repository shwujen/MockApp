import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../api/axios';
import { ShoppingCart, Plus, Minus, Trash2, PackageCheck } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

interface CartItem extends Product {
  quantity: number;
}

export default function Dashboard() {
  const { username } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'ready_to_ship'>('idle');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        await api.get('/api/me');
        const { data } = await api.get('/api/products');
        setProducts(data.products.slice(0, 3));
      } catch (err: any) {
        if (err.response?.status !== 401) {
          setError(err.response?.data?.message || '取得資料失敗');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCheckoutStatus('idle'); // Reset checkout status if user adds new items
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutStatus('ready_to_ship');
    setCart([]); // Empty the cart after checkout
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div className="container fade-in">
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome, {username}!</p>
        </div>
      </div>

      {error && (
        <div style={{ backgroundColor: 'rgba(239,68,68,0.1)', color: 'var(--danger-color)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', border: '1px solid rgba(239,68,68,0.3)' }}>
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ width: '40px', height: '40px', borderWidth: '3px' }} />
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {/* Products List */}
          <div style={{ flex: '1 1 60%' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', paddingLeft: '0.5rem', borderLeft: '4px solid var(--primary-color)' }}>精選商品</h2>
            <div className="products-grid" style={{ marginTop: 0 }}>
              {products.map(product => (
                <div key={product.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                  <p style={{ color: 'var(--primary-color)', fontWeight: 'bold', fontSize: '1.5rem', marginBottom: '1rem' }}>
                    ${product.price}
                  </p>
                  <p style={{ color: 'var(--text-muted)', flex: 1 }}>{product.description}</p>
                  <button className="btn" style={{ marginTop: '1.5rem', width: '100%' }} onClick={() => addToCart(product)}>
                    加入購物車
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Shopping Cart Side Panel */}
          <div style={{ flex: '1 1 30%', minWidth: '300px' }}>
            <div className="glass-panel" style={{ padding: '1.5rem', position: 'sticky', top: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
                <ShoppingCart size={24} color="var(--primary-color)" />
                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>購物車</h2>
              </div>

              {checkoutStatus === 'ready_to_ship' && (
                <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--success-color)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--success-color)' }}>
                  <PackageCheck size={20} />
                  <span style={{ fontWeight: 'bold' }}>結帳成功！狀態：準備出貨</span>
                </div>
              )}

              {cart.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>
                  {checkoutStatus === 'idle' ? '購物車是空的' : '繼續選購更多商品'}
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {cart.map(item => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(15, 23, 42, 0.5)', padding: '0.75rem', borderRadius: '8px' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '500' }}>{item.name}</div>
                        <div style={{ color: 'var(--primary-color)', fontSize: '0.875rem' }}>${item.price}</div>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'white', borderRadius: '4px', padding: '0.25rem', cursor: 'pointer' }}><Minus size={14} /></button>
                        <span style={{ minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'white', borderRadius: '4px', padding: '0.25rem', cursor: 'pointer' }}><Plus size={14} /></button>
                        <button onClick={() => removeFromCart(item.id)} style={{ background: 'transparent', border: 'none', color: 'var(--danger-color)', cursor: 'pointer', padding: '0.25rem', marginLeft: '0.25rem' }}><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                  
                  <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--card-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                      <span>總計:</span>
                      <span style={{ color: 'var(--primary-color)' }}>${cartTotal}</span>
                    </div>
                    
                    <button className="btn" style={{ width: '100%', backgroundColor: 'var(--success-color)' }} onClick={handleCheckout}>
                      結帳
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
