import { Link, NavLink } from 'react-router'
import { useAuth } from '../../context/AuthContext'
import Logo from './Logo'

export default function NavHeader() {
  const { isAuthenticated } = useAuth()
  const links = [
    { to: '/', label: 'Inicio' },
    { to: '/juegos', label: 'Juegos' },
    isAuthenticated
      ? { to: '/mi-cuenta', label: 'Mi cuenta' }
      : { to: '/acceso', label: 'Iniciar sesión / Registro' },
  ]

  return (
    <header className="border-b border-ink/10 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link to="/" aria-label="Ludoteca, ir al inicio">
          <Logo />
        </Link>
        <nav aria-label="Principal" className="flex flex-wrap gap-6 font-semibold">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `border-b-2 py-1 ${isActive ? 'border-meeple' : 'border-transparent hover:border-ink/30'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
