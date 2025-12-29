import { Link } from 'react-router-dom'
import "../styles/Home.css"

const Home = () => {
  return (
    <div className="home-container">
      <Link to="/user-notes" className="home-card glass-card">
        <span className="card-icon">📝</span>
        <span className="card-title">User Notes</span>
        <p className="text-muted">Access your personal notes</p>
      </Link>
      
      <Link to="/user-vault" className="home-card glass-card">
        <span className="card-icon">🔒</span>
        <span className="card-title">User Vault</span>
        <p className="text-muted">Securely store your items</p>
      </Link>
    </div>
  )
}

export default Home
