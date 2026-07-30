import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { ThemeProvider, ThemeContext } from './context/ThemeContext'
import { useContext } from 'react'
import Home from './pages/Home'
import Equipe from './pages/Equipe'
import Projets from './pages/Projets'
import Contact from './pages/Contact'

function Navigation() {
  const { darkMode, toggleTheme } = useContext(ThemeContext)

  return (
    <header style={styles.nav}>
      <div style={styles.links}>
        <Link style={styles.link} to="/">Accueil</Link>
        <Link style={styles.link} to="/equipe">Équipe</Link>
        <Link style={styles.link} to="/projets">Projets</Link>
        <Link style={styles.link} to="/contact">Contact</Link>
      </div>
      <button onClick={toggleTheme} style={styles.themeBtn}>
        {darkMode ? '☀️ Mode Clair' : '🌙 Mode Sombre'}
      </button>
    </header>
  )
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/equipe" element={<Equipe />} />
            <Route path="/projets" element={<Projets />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </Router>
    </ThemeProvider>
  )
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    backgroundColor: '#1a1a1a',
  },
  links: {
    display: 'flex',
    gap: '20px',
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  themeBtn: {
    padding: '8px 12px',
    cursor: 'pointer',
    borderRadius: '5px',
    border: 'none',
    backgroundColor: '#fff',
    fontWeight: 'bold',
  }
}

export default App