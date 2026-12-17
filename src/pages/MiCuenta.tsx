import { Navigate } from 'react-router'
import Page from '../components/layout/Page'
import { useAuth } from '../context/AuthContext'

export default function MiCuenta() {
  const { isAuthenticated, logout } = useAuth()
  if (!isAuthenticated) return <Navigate to="/acceso" replace />
  return (
    <Page title="Mi cuenta">
      <p>Aquí irán tu perfil y tu colección.</p>
      <button className="mt-6 underline" onClick={logout}>Cerrar sesión</button>
    </Page>
  )
}
