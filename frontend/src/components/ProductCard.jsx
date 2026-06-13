import { useState } from 'react'
import { addCart } from '../api'

export function ProductCard({ product, onAdd }) {
  const [qty, setQty] = useState(1)
  const [status, setStatus] = useState('')

  function dec() {
    setQty((q) => Math.max(1, q - 1))
  }
  function inc() {
    setQty((q) => q + 1)
  }

  const lowStock = product.stock !== undefined && product.stock > 0 && product.stock <= 5
  const outOfStock = product.stock !== undefined && product.stock <= 0

  async function handleAdd() {
    if (outOfStock) return
    const item = { productId: product.id, quantity: qty }
    try {
      const res = await addCart(item)
      if (onAdd) onAdd(res)
      setStatus('Added to cart')
    } catch (e) {
      setStatus(e.message)
    }
  }

  return (
    <article className={`product-card ${outOfStock ? 'is-unavailable' : ''}`}>
      <div className="product-visual" />
      <div className="product-body">
        <h3>{product.name}</h3>
        <p className="muted">{product.description || ''}</p>

        <div className="product-meta">
          <strong>Rs {Number(product.price).toFixed(0)}</strong>
          <span className="stock">{outOfStock ? 'Out of stock' : `${product.stock} in stock`}</span>
        </div>

        {lowStock && !outOfStock ? (
          <div className="stock-warning">Only {product.stock} left!</div>
        ) : null}

        <div className="product-actions">
          <div className="qty-control">
            <button type="button" onClick={dec} aria-label="Decrease quantity">
              -
            </button>
            <span>{qty}</span>
            <button type="button" onClick={inc} aria-label="Increase quantity">
              +
            </button>
          </div>

          <button className="primary-button small" onClick={handleAdd} disabled={outOfStock}>
            Add to cart
          </button>
        </div>
        {status ? <p className="card-status">{status}</p> : null}
      </div>
    </article>
  )
}

export default ProductCard
