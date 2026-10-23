import { Outlet } from 'react-router'
import { Link } from 'react-router'


function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true" />
          <span>
            <span className="brand-eyebrow">Team Rocket presents</span>
            <h1>Pokémon Team Builder</h1>
          </span>
        </Link>
        <Link className="team-button" to="/team-builder">
          Your Team
        </Link>
      </header>
      <main className="page-content">
        <Outlet />
      </main>
      <footer className="app-footer">Gotta build a team!</footer>
    </div>
  )
}

export default App
