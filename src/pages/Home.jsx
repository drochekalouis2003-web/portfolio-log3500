import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div style={styles.container}>
      {/* Seksyon Hero */}
      <section style={styles.hero}>
        <span style={styles.badge}>LOG3500 - Projet Web</span>
        <h1 style={styles.title}>Portfolio Professionnel Collectif</h1>
        <p style={styles.subtitle}>
          Bienvenue sur la plateforme officielle de notre équipe pour le cours 
          <strong> LOG3500 - Conception et programmation de sites Web I</strong>.
        </p>
        <div style={styles.ctaContainer}>
          <Link to="/projets" style={styles.primaryBtn}>Découvrir nos Projets</Link>
          <Link to="/equipe" style={styles.secondaryBtn}>Rencontrer l'Équipe</Link>
        </div>
      </section>

      {/* Seksyon Cartes d'accès rapide */}
      <section style={styles.features}>
        <div style={styles.card}>
          <div style={styles.icon}>👥</div>
          <h3>Notre Équipe</h3>
          <p>Découvrez les développeurs du projet, leurs rôles et leurs contributions via GitHub.</p>
          <Link to="/equipe" style={styles.cardLink}>Voir l'équipe →</Link>
        </div>

        <div style={styles.card}>
          <div style={styles.icon}>🚀</div>
          <h3>Nos Projets</h3>
          <p>Explorez nos réalisations académiques avec un système de filtrage par catégorie.</p>
          <Link to="/projets" style={styles.cardLink}>Voir les projets →</Link>
        </div>

        <div style={styles.card}>
          <div style={styles.icon}>📬</div>
          <h3>Contactez-nous</h3>
          <p>Une question ou une proposition ? Envoyez-nous un message directement via le formulaire.</p>
          <Link to="/contact" style={styles.cardLink}>Envoyer un message →</Link>
        </div>
      </section>

      {/* Seksyon Technologies */}
      <section style={styles.techSection}>
        <h2 style={styles.techTitle}>Technologies Utilisées</h2>
        <div style={styles.techGrid}>
          <span style={styles.techBadge}>React 18</span>
          <span style={styles.techBadge}>Vite</span>
          <span style={styles.techBadge}>React Router v6</span>
          <span style={styles.techBadge}>Context API</span>
          <span style={styles.techBadge}>Node.js / Express</span>
          <span style={styles.techBadge}>GitHub REST API</span>
        </div>
      </section>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  hero: {
    textAlign: 'center',
    padding: '50px 20px',
    backgroundColor: 'rgba(0, 112, 243, 0.05)',
    borderRadius: '16px',
    marginBottom: '50px',
    border: '1px solid rgba(0, 112, 243, 0.1)',
  },
  badge: {
    backgroundColor: '#0070f3',
    color: '#fff',
    fontSize: '13px',
    fontWeight: 'bold',
    padding: '5px 12px',
    borderRadius: '20px',
    display: 'inline-block',
    marginBottom: '15px',
  },
  title: {
    fontSize: '36px',
    fontWeight: '800',
    marginBottom: '15px',
    lineHeight: '1.2',
  },
  subtitle: {
    fontSize: '18px',
    color: '#666',
    maxWidth: '700px',
    margin: '0 auto 30px auto',
    lineHeight: '1.6',
  },
  ctaContainer: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    backgroundColor: '#0070f3',
    color: '#fff',
    padding: '12px 24px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '15px',
    transition: 'transform 0.2s',
  },
  secondaryBtn: {
    backgroundColor: '#24292e',
    color: '#fff',
    padding: '12px 24px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '15px',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '25px',
    marginBottom: '60px',
  },
  card: {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    color: '#333',
  },
  icon: {
    fontSize: '35px',
    marginBottom: '15px',
  },
  cardLink: {
    color: '#0070f3',
    textDecoration: 'none',
    fontWeight: 'bold',
    marginTop: '15px',
    display: 'inline-block',
  },
  techSection: {
    textAlign: 'center',
    paddingTop: '20px',
  },
  techTitle: {
    fontSize: '22px',
    marginBottom: '20px',
  },
  techGrid: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  techBadge: {
    backgroundColor: '#eef2ff',
    color: '#4f46e5',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
  }
}