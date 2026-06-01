import { useState, useEffect } from 'react'
import { getOrders, createOrder, deleteOrder, getCustomers, getProducts } from '../services/api'
import toast from 'react-hot-toast'
import { Plus, Trash2, X, ChevronDown, ChevronUp } from 'lucide-react'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])
  const [modal, setModal] = useState(false)
  const [expanded, setExpanded] = useState(null)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ customer_id: '', items: [{ product_id: '', quantity: 1 }] })

  const load = () => getOrders().then(r => setOrders(r.data)).catch(() => toast.error('Failed to load orders'))

  useEffect(() => {
    load()
    getCustomers().then(r => setCustomers(r.data)).catch(console.error)
    getProducts().then(r => setProducts(r.data)).catch(console.error)
  }, [])

  const addItem = () => setForm({ ...form, items: [...form.items, { product_id: '', quantity: 1 }] })
  const removeItem = (i) => setForm({ ...form, items: form.items.filter((_, idx) => idx !== i) })
  const updateItem = (i, field, val) => {
    const items = [...form.items]
    items[i] = { ...items[i], [field]: val }
    setForm({ ...form, items })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.customer_id) return toast.error('Select a customer')
    const hasEmpty = form.items.some(it => !it.product_id)
    if (hasEmpty) return toast.error('All items need a product')
    setLoading(true)
    try {
      await createOrder({
        customer_id: parseInt(form.customer_id),
        items: form.items.map(it => ({ product_id: parseInt(it.product_id), quantity: parseInt(it.quantity) }))
      })
      toast.success('Order placed!')
      load(); setModal(false); setForm({ customer_id: '', items: [{ product_id: '', quantity: 1 }] })
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Error placing order')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Cancel this order? Stock will be restored.')) return
    try {
      await deleteOrder(id)
      toast.success('Order cancelled & stock restored')
      load()
    } catch {
      toast.error('Failed to cancel')
    }
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Or<span>ders</span></h1>
        <button className="btn btn-primary" onClick={() => setModal(true)}><Plus size={16} />New Order</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {orders.length === 0 && (
          <div className="card empty-state">No orders yet</div>
        )}
        {orders.map(o => (
          <div key={o.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem', cursor: 'pointer' }}
              onClick={() => setExpanded(expanded === o.id ? null : o.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent2)' }}>#{o.id}</span>
                <div>
                  <strong>{o.customer?.full_name}</strong>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{new Date(o.created_at).toLocaleString()}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}>₹{Number(o.total_amount).toFixed(2)}</span>
                <span className={`badge ${o.status === 'pending' ? 'badge-yellow' : 'badge-green'}`}>{o.status}</span>
                <button className="btn btn-danger btn-sm" onClick={e => { e.stopPropagation(); handleDelete(o.id) }}><Trash2 size={14} /></button>
                {expanded === o.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </div>
            {expanded === o.id && (
              <div style={{ padding: '0 1.5rem 1rem', borderTop: '1px solid var(--border)' }}>
                <table style={{ marginTop: '0.75rem' }}>
                  <thead>
                    <tr><th>Product ID</th><th>Qty</th><th>Unit Price</th><th>Subtotal</th></tr>
                  </thead>
                  <tbody>
                    {o.items.map(item => (
                      <tr key={item.id}>
                        <td><span className="sku-chip">ID:{item.product_id}</span></td>
                        <td>{item.quantity}</td>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>₹{Number(item.unit_price).toFixed(2)}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>₹{(item.quantity * item.unit_price).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" style={{ maxWidth: 540 }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 className="modal-title" style={{ margin: 0 }}>New Order</h2>
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Customer *</label>
                <select className="form-select" required value={form.customer_id} onChange={e => setForm({ ...form, customer_id: e.target.value })}>
                  <option value="">-- Select Customer --</option>
                  {customers.map(c => <option key={c.id} value={c.id}>{c.full_name} ({c.email})</option>)}
                </select>
              </div>

              <div className="form-label" style={{ marginBottom: '0.5rem' }}>Order Items *</div>
              {form.items.map((item, i) => (
                <div key={i} className="order-item-row">
                  <div className="form-group" style={{ flex: 2 }}>
                    <select className="form-select" value={item.product_id} onChange={e => updateItem(i, 'product_id', e.target.value)}>
                      <option value="">-- Product --</option>
                      {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity}) — ₹{p.price}</option>)}
                    </select>
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <input className="form-input" type="number" min="1" value={item.quantity} onChange={e => updateItem(i, 'quantity', e.target.value)} placeholder="Qty" />
                  </div>
                  {form.items.length > 1 && (
                    <button type="button" className="btn btn-danger btn-sm" style={{ marginBottom: '0' }} onClick={() => removeItem(i)}><X size={14} /></button>
                  )}
                </div>
              ))}

              <button type="button" className="btn btn-ghost btn-sm" onClick={addItem} style={{ marginBottom: '1rem' }}><Plus size={14} />Add Item</button>

              <div className="form-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Placing...' : 'Place Order'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
