import { useEffect, useMemo, useState } from 'react'
import { clearCart, listCart, placeOrder, removeCartItem } from '../api'

export function CartPage() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('')
  const [timer, setTimer] = useState(120)
  const [paymentStarted, setPaymentStarted] = useState(false)

  useEffect(() => {
    let mounted = true
    listCart()
      .then((data) => mounted && setItems(Array.isArray(data) ? data : []))
      .catch((e) => mounted && setStatus(e.message))
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (!paymentStarted || timer <= 0) return undefined
    const id = window.setInterval(() => {
      setTimer((value) => {
        if (value <= 1) {
          setStatus('Payment window expired. Order marked as cancelled for demo.')
          return 0
        }
        return value - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [paymentStarted, timer])

  const totalItems = useMemo(() => items.reduce((sum, item) => sum + Number(item.quantity || 0), 0), [items])
  const subtotal = totalItems * 149
  const discount = subtotal > 300 ? Math.round(subtotal * 0.1) : 0
  const total = subtotal - discount

  async function handleRemove(id) {
    await removeCartItem(id)
    setItems((value) => value.filter((item) => item.id !== id))
  }

  async function handleClear() {
    await clearCart()
    setItems([])
  }

  async function handlePlaceOrder() {
    setPaymentStarted(true)
    setStatus('Dummy QR generated. Complete payment within 2 minutes.')
    try {
      await placeOrder({ totalAmount: total, status: 'PAYMENT_PENDING', userId: 1 })
    } catch {
      // The UI still demonstrates the payment flow if the backend rejects the demo payload.
    }
  }

  return (
    <div className="container page-stack">
      <section className="page-hero compact-hero">
        <div>
          <span className="eyebrow">Checkout</span>
          <h1>Review cart, calculate bill, and complete payment.</h1>
          <p>
            Includes offer calculation, dummy QR payment, and timeout messaging for unpaid orders.
          </p>
        </div>
        <div className="payment-card">
          <span>Payment timer</span>
          <strong>{paymentStarted ? `${Math.floor(timer / 60)}:${String(timer % 60).padStart(2, '0')}` : '2:00'}</strong>
          <p>{paymentStarted ? 'Awaiting customer confirmation' : 'Starts after placing order'}</p>
        </div>
      </section>

      <section className="checkout-layout">
        <div className="cart-list panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Cart items</span>
              <h2>Selected products</h2>
            </div>
            <button type="button" className="ghost-button" onClick={handleClear}>
              Clear cart
            </button>
          </div>

          {items.length ? (
            items.map((item) => (
              <article key={item.id} className="cart-row">
                <div>
                  <strong>Product #{item.productId}</strong>
                  <span>Quantity {item.quantity}</span>
                </div>
                <button type="button" className="text-button" onClick={() => handleRemove(item.id)}>
                  Remove
                </button>
              </article>
            ))
          ) : (
            <div className="empty-state">Your cart is empty. Add items from the menu page.</div>
          )}
        </div>

        <aside className="bill-card panel">
          <span className="eyebrow">Bill summary</span>
          <h2>Order total</h2>
          <div className="bill-line">
            <span>Items</span>
            <strong>{totalItems}</strong>
          </div>
          <div className="bill-line">
            <span>Subtotal</span>
            <strong>Rs {subtotal}</strong>
          </div>
          <div className="bill-line">
            <span>Offer discount</span>
            <strong>- Rs {discount}</strong>
          </div>
          <div className="bill-total">
            <span>Payable</span>
            <strong>Rs {total}</strong>
          </div>
          <button type="button" className="primary-button full-button" onClick={handlePlaceOrder}>
            Generate dummy QR
          </button>
          {paymentStarted ? (
            <button type="button" className="secondary-button full-button" onClick={() => setStatus('Payment completed. Order moved to processing queue.')}>
              I have completed payment
            </button>
          ) : null}
          {status ? <p className="form-status">{status}</p> : null}
        </aside>
      </section>
    </div>
  )
}
