import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import Acceso from './pages/Acceso'
import EnConstruccion from './pages/EnConstruccion'
import Inicio from './pages/Inicio'
import Juegos from './pages/Juegos'
import MiCuenta from './pages/MiCuenta'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="juegos" element={<Juegos />} />
        <Route path="acceso" element={<Acceso />} />
        <Route path="mi-cuenta" element={<MiCuenta />} />
        <Route path="*" element={<EnConstruccion />} />
      </Route>
    </Routes>
  )
}
