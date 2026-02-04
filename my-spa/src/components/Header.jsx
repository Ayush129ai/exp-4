import { Link } from 'react-router-dom'

function Header() {
  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        <h1 style={titleStyle}>MyApp</h1>
        <p style={subtitleStyle}>Your Amazing React SPA</p>

        <nav style={navStyle}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/about" style={linkStyle}>About</Link>
          <Link to="/contact" style={linkStyle}>Contact</Link>
          <Link to="/projects" style={linkStyle}>Projects</Link>
          <Link to="/react-class" style={linkStyle}>React Class</Link>
          <Link to="/backend" style={linkStyle}>Backend</Link>
        </nav>
      </div>
    </header>
  )
}

const headerStyle = {
  backgroundColor: '#282c34',
  color: 'white',
  padding: '2rem 0',
  textAlign: 'center',
  borderBottom: '3px solid #61dafb'
}

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem'
}

const titleStyle = {
  margin: '0 0 0.5rem 0',
  fontSize: '2.5rem'
}

const subtitleStyle = {
  margin: 0,
  fontSize: '1rem',
  opacity: 0.7
}

const navStyle = {
  marginTop: '1rem'
}

const linkStyle = {
  color: 'white',
  marginRight: '1rem',
  textDecoration: 'none',
  fontSize: '1rem'
}

export default Header
