import { Outlet } from 'react-router'
import Footer from './Footer'
import NavHeader from './NavHeader'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-ink">
      <NavHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
