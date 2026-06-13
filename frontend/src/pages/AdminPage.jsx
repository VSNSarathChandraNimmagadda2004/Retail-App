import { useEffect, useMemo, useState } from 'react'
import { getInventory, getNotifications, getOffers, getPayments, getProducts } from '../api'

export function AdminPage() {
  const [products, setProducts] = useState([])
  const [inventory, setInventory] = useState([])
  const [offers, setOffers] = useState([])
  const [payments, setPayments] = useState([])
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    let mounted = true
    Promise.all([getProducts(), getInventory(), getOffers(), getPayments(), getNotifications()]).then(
      ([productData, inventoryData, offerData, paymentData, notificationData]) => {
        if (!mounted) return
        setProducts(Array.isArray(productData) ? productData : [])
        setInventory(Array.isArray(inventoryData) ? inventoryData : [])
        setOffers(Array.isArray(offerData) ? offerData : [])
        setPayments(Array.isArray(paymentData) ? paymentData : [])
        setNotifications(Array.isArray(notificationData) ? notificationData : [])
      },
    )
    return () => {
      mounted = false
    }
  }, [])

  const lowStock = useMemo(
    () => inventory.filter((item) => Number(item.quantity || 0) <= 10),
    [inventory],
  )

  return (
    <div className="container page-stack">
      <section className="page-hero compact-hero">
        <div>
          <span className="eyebrow">Retailer admin</span>
          <h1>Operations dashboard for inventory, offers, and order readiness.</h1>
          <p>
            A clean control center for product catalog, stock alerts, promotions, payment records,
            and customer order operations.
          </p>
        </div>
        <div className="hero-metric-strip">
          <div>
            <strong>{products.length}</strong>
            <span>Products</span>
          </div>
          <div>
            <strong>{lowStock.length}</strong>
            <span>Low stock</span>
          </div>
          <div>
            <strong>{offers.length}</strong>
            <span>Offers</span>
          </div>
        </div>
      </section>

      <section className="admin-grid">
        <div className="panel wide-panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Inventory service</span>
              <h2>Stock availability</h2>
            </div>
            <span className="status-pill">Auto-update ready</span>
          </div>
          <div className="data-table">
            <div className="data-row table-head">
              <span>Item</span>
              <span>Category</span>
              <span>Quantity</span>
              <span>Status</span>
            </div>
            {(inventory.length ? inventory : products.slice(0, 4)).map((item) => {
              const quantity = item.quantity ?? item.stock ?? 0
              return (
                <div className="data-row" key={item.id || item.name}>
                  <span>{item.name}</span>
                  <span>{item.category || 'Catalog'}</span>
                  <span>{quantity}</span>
                  <span className={quantity <= 10 ? 'danger-text' : 'success-text'}>
                    {quantity <= 10 ? 'Refill needed' : 'Available'}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="panel">
          <span className="eyebrow">Promotions</span>
          <h2>Scheduled offers</h2>
          <div className="stack-list">
            {(offers.length ? offers : [{ couponCode: 'WEEKEND10', discountPercentage: 10 }]).map((offer) => (
              <article key={offer.id || offer.couponCode || offer.code}>
                <strong>{offer.couponCode || offer.code}</strong>
                <span>{offer.discountPercentage || 10}% discount configured</span>
              </article>
            ))}
          </div>
        </div>

        <div className="panel">
          <span className="eyebrow">Payment service</span>
          <h2>Payment records</h2>
          <div className="stack-list">
            {(payments.length ? payments : [{ id: 'Demo', status: 'Ready', amount: 0 }]).map((payment) => (
              <article key={payment.id}>
                <strong>Payment {payment.id}</strong>
                <span>{payment.status} - Rs {payment.amount || 0}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="panel wide-panel">
          <span className="eyebrow">Notification service</span>
          <h2>Operational alerts</h2>
          <div className="alert-grid">
            <article>
              <strong>Low stock threshold</strong>
              <p>{lowStock.length ? `${lowStock.length} item(s) need refill.` : 'All tracked items are healthy.'}</p>
            </article>
            <article>
              <strong>Order queue</strong>
              <p>Parallel processing model ready for retailer fulfillment.</p>
            </article>
            <article>
              <strong>Messages</strong>
              <p>{notifications.length} notification records available.</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}
