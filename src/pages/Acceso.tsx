import { useNavigate } from 'react-router'
import Page from '../components/layout/Page'
import { useAuth } from '../context/AuthContext'

export default function Acceso() {
  const { login } = useAuth()
  const navigate = useNavigate()
  return (
    <Page title="Iniciar sesión / Registro">
      <p>Los formularios se agregarán al conectar la autenticación.</p>
      {import.meta.env.DEV && (
        <button
          className="mt-6 rounded-lg bg-ink px-5 py-3 font-semibold text-white"
          onClick={() => { login(); navigate('/mi-cuenta') }}
        >
          Simular sesión (solo desarrollo)
        </button>
      )}
    </Page>
  )
}
