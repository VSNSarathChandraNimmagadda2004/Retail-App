const orderSteps = [
  ['Placed', 'Order created and payment window opened'],
  ['Paid', 'Customer confirmed dummy QR payment'],
  ['Queued', 'Supplier queue receives the order'],
  ['Packed', 'Inventory is reserved and order is prepared'],
  ['Delivered', 'Customer receives status confirmation'],
]

const history = [
  { id: 'ORD-1042', status: 'Delivered', amount: 'Rs 428', time: 'Today, 11:40 AM' },
  { id: 'ORD-1039', status: 'Cancelled', amount: 'Rs 310', time: 'Today, 10:12 AM' },
  { id: 'ORD-1028', status: 'Delivered', amount: 'Rs 612', time: 'Yesterday' },
]

export function OrdersPage() {
  return (
    <div className="container page-stack">
      <section className="page-hero compact-hero">
        <div>
          <span className="eyebrow">Order management</span>
          <h1>Track every order from cart to delivery.</h1>
          <p>
            Clear status updates for customers and a queue-ready model for supplier fulfillment.
          </p>
        </div>
        <div className="hero-metric-strip">
          <div>
            <strong>03</strong>
            <span>Active orders</span>
          </div>
          <div>
            <strong>10m</strong>
            <span>Auto-cancel rule</span>
          </div>
          <div>
            <strong>Live</strong>
            <span>Status alerts</span>
          </div>
        </div>
      </section>

      <section className="tracking-layout">
        <div className="panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Current order</span>
              <h2>ORD-1048 tracking</h2>
            </div>
            <span className="status-pill success">Processing</span>
          </div>
          <div className="timeline">
            {orderSteps.map(([title, text], index) => (
              <article key={title} className={index < 3 ? 'is-done' : ''}>
                <span>{index + 1}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="panel">
          <span className="eyebrow">History</span>
          <h2>Recent orders</h2>
          <div className="history-list">
            {history.map((order) => (
              <article key={order.id}>
                <div>
                  <strong>{order.id}</strong>
                  <span>{order.time}</span>
                </div>
                <div>
                  <strong>{order.amount}</strong>
                  <span>{order.status}</span>
                </div>
              </article>
            ))}
          </div>
        </aside>
      </section>
    </div>
  )
}
