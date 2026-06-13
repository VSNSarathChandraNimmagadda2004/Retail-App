import { useEffect, useMemo, useState } from 'react'
import { getOffers, getProducts } from '../api'
import ProductCard from '../components/ProductCard'

const categories = ['All', 'Pizza', 'Drinks', 'Bread', 'Burgers']

export function MenuPage() {
  const [products, setProducts] = useState([])
  const [offers, setOffers] = useState([])
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [cartAdds, setCartAdds] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    getProducts()
      .then((data) => mounted && setProducts(Array.isArray(data) ? data : []))
      .catch((e) => mounted && setError(e.message))

    getOffers()
      .then((data) => mounted && setOffers(Array.isArray(data) ? data : []))
      .catch(() => {})

    return () => {
      mounted = false
    }
  }, [])

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category
      const haystack = `${product.name || ''} ${product.description || ''}`.toLowerCase()
      return matchesCategory && haystack.includes(query.toLowerCase())
    })
  }, [products, category, query])

  return (
    <div className="container page-stack">
      <section className="page-hero compact-hero">
        <div>
          <span className="eyebrow">Customer experience</span>
          <h1>Menu browsing built for quick ordering.</h1>
          <p>
            Search categories, see live stock, apply offers, and add items without a cluttered
            shopping flow.
          </p>
        </div>
        <div className="hero-metric-strip">
          <div>
            <strong>{products.length}</strong>
            <span>Menu items</span>
          </div>
          <div>
            <strong>{offers.length}</strong>
            <span>Live offers</span>
          </div>
          <div>
            <strong>{cartAdds}</strong>
            <span>Added now</span>
          </div>
        </div>
      </section>

      <section className="commerce-toolbar">
        <div className="search-box">
          <span>Search</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Pizza, drinks, bread..."
          />
        </div>
        <div className="category-tabs" aria-label="Menu categories">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={category === item ? 'is-active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {offers.length ? (
        <section className="offer-strip">
          {offers.slice(0, 3).map((offer) => (
            <article key={offer.id || offer.couponCode || offer.code}>
              <span>Offer code</span>
              <strong>{offer.couponCode || offer.code}</strong>
              <p>{offer.discountPercentage || offer.discount || 10}% off on eligible orders</p>
            </article>
          ))}
        </section>
      ) : null}

      <section className="section-block">
        <div className="section-heading row-heading">
          <div>
            <span className="eyebrow">Live catalog</span>
            <h2>Available food items</h2>
          </div>
          <p>{filtered.length} results</p>
        </div>

        {error ? <p className="form-status">{error}</p> : null}
        <div className="product-grid">
          {filtered.length ? (
            filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={() => setCartAdds((value) => value + 1)}
              />
            ))
          ) : (
            <div className="empty-state">No menu items match this filter.</div>
          )}
        </div>
      </section>
    </div>
  )
}
