import { useState, useEffect } from 'react'

// Konfigirasyon manm yo ak wòl/tach espesifik yo nan pwojè a
const teamMembersInfo = [
  {
    username: 'marty-rfm',
    role: 'Intégration Sémantique & UI/UX',
    tasks: [
      'Création de la structure HTML5 sémantique',
      'Design responsive CSS (Flexbox & Grid)',
      'Accessibilité W3C & Gestion du thème Sombre/Clair'
    ]
  },
  {
    username: 'drochekalouis2003-web',
    role: 'Architecture Client & React',
    tasks: [
      'Configuration de React Router v6 pour la navigation SPA',
      'Développement des composants d’interface réutilisables',
      'Validation dynamique des formulaires côté client'
    ]
  },
  {
    username: 'Wildaniel',
    role: 'Développement Backend & DevOps',
    tasks: [
      'Configuration du serveur Node.js & Express',
      'Consommation de l’API REST GitHub',
      'Gestion du dépôt Git/GitHub et déploiement sur Railway'
    ]
  }
]

export default function Equipe() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        const fetchedMembers = []
        
        for (const info of teamMembersInfo) {
          const res = await fetch(`https://api.github.com/users/${info.username}`)
          if (!res.ok) {
            throw new Error(`Utilisateur introuvable : ${info.username}`)
          }
          const data = await res.json()
          fetchedMembers.push({
            ...data,
            role: info.role,
            tasks: info.tasks
          })
        }

        setMembers(fetchedMembers)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTeamData()
  }, [])

  if (loading) return <div style={{ textAlign: 'center', padding: '40px' }}>Chargement des membres...</div>
  if (error) return <div style={{ textAlign: 'center', padding: '40px', color: 'red' }}>Erreur : {error}</div>

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Membres de l'Équipe du Projet</h2>
      <div style={styles.grid}>
        {members.map(member => (
          <div key={member.id} style={styles.card}>
            <img 
              src={member.avatar_url} 
              alt={member.name || member.login} 
              style={styles.avatar} 
            />
            <h3 style={styles.memberName}>{member.name || member.login}</h3>
            <p style={styles.roleBadge}>{member.role}</p>
            
            <div style={styles.taskList}>
              <h4 style={styles.taskTitle}>Tâches assignées :</h4>
              <ul style={styles.ul}>
                {member.tasks.map((task, index) => (
                  <li key={index} style={styles.li}>{task}</li>
                ))}
              </ul>
            </div>

            <p style={styles.repos}><strong>Dépôts publics :</strong> {member.public_repos}</p>
            <a 
              href={member.html_url} 
              target="_blank" 
              rel="noopener noreferrer" 
              style={styles.button}
            >
              Voir Profil GitHub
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
    maxWidth: '1100px',
    margin: '0 auto',
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '25px',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    textAlign: 'center',
    width: '300px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    color: '#333',
  },
  avatar: {
    width: '110px',
    height: '110px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginBottom: '15px',
  },
  memberName: {
    margin: '5px 0',
  },
  roleBadge: {
    backgroundColor: '#eef2ff',
    color: '#4f46e5',
    fontWeight: 'bold',
    fontSize: '13px',
    padding: '4px 10px',
    borderRadius: '15px',
    marginBottom: '15px',
  },
  taskList: {
    textAlign: 'left',
    width: '100%',
    marginBottom: '15px',
  },
  taskTitle: {
    fontSize: '14px',
    marginBottom: '6px',
    color: '#111',
  },
  ul: {
    paddingLeft: '18px',
    margin: '0',
  },
  li: {
    fontSize: '13px',
    color: '#555',
    marginBottom: '4px',
  },
  repos: {
    fontSize: '14px',
    marginTop: 'auto',
    marginBottom: '15px',
  },
  button: {
    display: 'inline-block',
    padding: '8px 16px',
    backgroundColor: '#24292e',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    fontSize: '14px',
  },
}