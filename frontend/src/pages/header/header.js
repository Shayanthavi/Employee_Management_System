import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./header.css";

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Navbar className="custom-navbar" variant="dark" expand="lg" style={{ minHeight: '60px', padding: '0.5rem 2rem' }}>
      <Container fluid>
        <Navbar.Brand as={Link} to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'linear-gradient(90deg, #c84662 0%, #d29999 100%)',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: '1.5rem',
            marginRight: 12,
            boxShadow: '0 2px 8px rgba(200,70,98,0.10)'
          }}>EM</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar-nav" />
        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="me-auto" style={{ alignItems: 'center' }}>
            {isAuthenticated() && (
              <>
                {/* Use NavLink for active tab highlighting */}
                <Nav.Link as={require('react-router-dom').NavLink} to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} end>
                  Dashboard
                </Nav.Link>
                <Nav.Link as={require('react-router-dom').NavLink} to="/employees" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  Employees
                </Nav.Link>
                <Nav.Link as={require('react-router-dom').NavLink} to="/attendance" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  Attendance
                </Nav.Link>
                <Nav.Link as={require('react-router-dom').NavLink} to="/leave" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  Leave
                </Nav.Link>
              </>
            )}
          </Nav>
          <Nav className="ms-auto" style={{ alignItems: 'center' }}>
            {isAuthenticated() ? (
              <>
                <span className="user-avatar">
                  {user?.username ? user.username.charAt(0).toUpperCase() : 'U'}
                </span>
                <Navbar.Text className="me-3 text-light">
                  {user?.username}
                </Navbar.Text>
                <Button 
                  variant="outline-light" 
                  onClick={handleLogout}
                  className="ms-2"
                >
                  Logout
                </Button>
              </>
            ) : null}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;