import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { isAdmin, isAuthenticated } from './api'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { MenuPage } from './pages/MenuPage'
import { CartPage } from './pages/CartPage'
import { OrdersPage } from './pages/OrdersPage'
import { AdminPage } from './pages/AdminPage'
import './App.css'

function RoleHome() {
  if (!isAuthenticated()) return <Navigate to="/login" replace />
  return <Navigate to={isAdmin() ? '/admin' : '/menu'} replace />
}

function CustomerRoute() {
  if (!isAuthenticated()) return <Navigate to="/login" replace />
  if (isAdmin()) return <Navigate to="/admin" replace />
  return <Outlet />
}

function AdminRoute() {
  if (!isAuthenticated()) return <Navigate to="/login" replace />
  if (!isAdmin()) return <Navigate to="/menu" replace />
  return <Outlet />
}

function Shell() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route path="/" element={<RoleHome />} />
        <Route element={<CustomerRoute />}>
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<OrdersPage />} />
        </Route>
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminPage />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
