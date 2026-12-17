import { Link } from 'react-router'
import Logo from './Logo'

const columns = [
  {
    title: 'Compañía',
    links: [['Nosotros', '/nosotros'], ['Contacto', '/contacto'], ['Publicidad', '/publicidad'], ['Apóyanos', '/apoyanos']],
  },
  {
    title: 'Políticas',
    links: [['Normas de la comunidad', '/normas'], ['Privacidad', '/privacidad'], ['Términos', '/terminos'], ['Administrar cookies', '/cookies']],
  },
]
// Pendiente: reemplazar por enlaces reales, íconos y badges oficiales de las tiendas.
const social = ['Facebook', 'Bluesky', 'Instagram', 'YouTube', 'Twitch', 'Discord']
const stores = ['App Store', 'Google Play']

const heading = 'mb-4 text-sm font-semibold text-white/70'

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className={heading}>{title}</h2>
            <ul className="space-y-2">
              {links.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className={heading}>Conéctate</h2>
          <ul className="mb-5 flex flex-wrap gap-2">
            {social.map((name) => (
              <li key={name}>
                <span title={name} aria-label={name} role="img" className="grid size-8 place-items-center rounded bg-white/10 text-xs font-semibold">
                  {name.slice(0, 2)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {stores.map((store) => (
              <span key={store} className="rounded-md border border-white/40 bg-black px-4 py-2 text-sm">
                {store} (pronto)
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
