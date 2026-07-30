import { useState } from 'react'

const initialProjects = [
  {
    id: 1,
    title: 'Portfolio Collectif LOG3500',
    category: 'Web',
    description: 'Application web SPA développée avec React, Vite, Node.js et Express.',
    tech: ['React', 'Node.js', 'Context API'],
    link: 'https://github.com'
  },
  {
    id: 2,
    title: 'Système de Gestion d\'Inventaire',
    category: 'Backend',
    description: 'API RESTful pour la gestion des stocks avec authentification sécurisée.',
    tech: ['Express', 'MongoDB', 'JWT'],
    link: 'https://github.com'
  },
  {
    id: 3,
    title: 'Application Mobile Météo',
    category: 'Mobile',
    description: 'Application mobile pour le suivi des conditions météorologiques en temps réel.',
    tech: ['React Native', 'OpenWeather API'],
    link: 'https://github.com'
  },
  {
    id: 4,
    title: 'Tableau de Bord E-commerce',
    category: 'Web',
    description: 'Interface de gestion pour le suivi des ventes et statistiques de boutique en ligne.',
    tech: ['React', 'CSS Grid', 'Chart.js'],
    link: 'https://github.com'
  }
]

export default function Projets() {
  const [filter, setFilter] = useState('Tous')

  const filteredProjects = filter === 'Tous' 
    ? initialProjects 
    : initialProjects.filter(p => p.category === filter)

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Galerie de Nos Projets</h2>

      {/* Filtres */}
      <div style={styles.filterContainer}>
        {['Tous', 'Web', 'Mobile', 'Backend'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              ...styles.filterBtn,
              backgroundColor: filter === cat ? '#0070f3' : '#e0e0e0',
              color: filter === cat ? '#fff' : '#333',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grille de Projets */}
      <div style={styles.grid}>
        {filteredProjects.map(project => (
          <div key={project.id} style={styles.card}>
            <span style={styles.badge}>{project.category}</span>
            <h3 style={styles.cardTitle}>{project.title}</h3>
            <p style={styles.description}>{project.description}</p>
            <div style={styles.techStack}>
              {project.tech.map((t, index) => (
                <span key={index} style={styles.techTag}>{t}</span>
              ))}
            </div>
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              style={styles.link}
            >
              Voir sur GitHub →
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  filterContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '30px',
  },
  filterBtn: {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.2s ease',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    color: '#333',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#eef2ff',
    color: '#4f46e5',
    fontSize: '12px',
    fontWeight: 'bold',
    padding: '4px 8px',
    borderRadius: '4px',
    marginBottom: '10px',
  },
  cardTitle: {
    margin: '0 0 10px 0',
  },
  description: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '15px',
  },
  techStack: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginBottom: '15px',
  },
  techTag: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
    fontSize: '12px',
    padding: '2px 6px',
    borderRadius: '4px',
  },
  link: {
    color: '#0070f3',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '14px',
  }
}