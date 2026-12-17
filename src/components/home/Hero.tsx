import { Link } from 'react-router'
import { useAuth } from '../../context/AuthContext'

const features = [
  ['Explora el catálogo', 'Busca juegos y revisa su información.'],
  ['Arma tu colección', 'Guarda los juegos que tienes en tu cuenta.'],
  ['Elige qué jugar', 'Encuentra algo para tu grupo y el tiempo que tienen.'],
]

export default function Hero() {
  const { isAuthenticated } = useAuth()
  return (
    <>
      <section className="bg-felt text-white">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h1 className="max-w-2xl font-display text-5xl font-extrabold leading-tight md:text-6xl">
            Tus juegos de mesa, en un solo lugar
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">
            Descubre títulos, lleva tu colección y decide qué sacar a la mesa esta noche.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 font-semibold">
            <Link to="/juegos" className="rounded-lg bg-meeple px-6 py-3 text-ink">Ver juegos</Link>
            <Link to={isAuthenticated ? '/mi-cuenta' : '/acceso'} className="rounded-lg border border-white/60 px-6 py-3">
              {isAuthenticated ? 'Ir a mi cuenta' : 'Crear cuenta'}
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-3">
        {features.map(([title, text]) => (
          <div key={title} className="border-t-4 border-meeple pt-4">
            <h2 className="font-display text-xl font-extrabold">{title}</h2>
            <p className="mt-2 text-ink/75">{text}</p>
          </div>
        ))}
      </section>
    </>
  )
}
