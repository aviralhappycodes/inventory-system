import { useState, useEffect } from 'react'
import { getDashboard } from '../services/api'
import { Package, Users, ShoppingCart, AlertTriangle } from 'lucide-react'

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboard()
      .then(r => setData(r.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="empty-state">Loading dashboard...</div>
  if (!data) return <div className="empty-state">Failed to load dashboard.</div>

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dash<span>board</span></h1>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-label">Total Products</span>
          <span className="stat-value">{data.total_products}</span>
        </div>
        <div className="stat-card purple">
          <span className="stat-label">Customers</span>
          <span className="stat-value">{data.total_customers}</span>
        </div>
        <div className="stat-card warn">
          <span className="stat-label">Orders</span>
          <span className="stat-value">{data.total_orders}</span>
        </div>
        <div className="stat-card danger">
          <span className="stat-label">Low Stock</span>
          <span className="stat-value">{data.low_stock_products.length}</span>
        </div>
      </div>

      {data.low_stock_products.length > 0 && (
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <AlertTriangle size={18} color="var(--warning)" />
            <strong>Low Stock Alert</strong>
          </div>
          {data.low_stock_products.map(p => (
            <div key={p.id} className="low-stock-item">
              <span>{p.name}</span>
              <span className="sku-chip">{p.sku}</span>
              <span className="badge badge-yellow">Qty: {p.quantity}</span>
            </div>
          ))}
        </div>
      )}

      {data.low_stock_products.length === 0 && (
        <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
          ✅ All products are well stocked
        </div>
      )}
    </div>
  )
}
