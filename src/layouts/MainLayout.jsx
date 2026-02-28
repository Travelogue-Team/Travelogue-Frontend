import { Outlet, NavLink } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function MainLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar expand="lg" className="bg-body-tertiary shadow-sm">
        <Container>
          <Navbar.Brand href="/" className="fw-bold">
            <i className="bi bi-box-seam me-2"></i>
            StarterApp
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-navbar" />
          <Navbar.Collapse id="main-navbar">
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="/" end className={({ isActive }) => (isActive ? 'active fw-semibold' : '')}>
                <i className="bi bi-house-door me-1"></i>
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="/map" className={({ isActive }) => (isActive ? 'active fw-semibold' : '')}>
                <i className="bi bi-map me-1"></i>
                Map
              </Nav.Link>
              <Nav.Link as={NavLink} to="/editor" className={({ isActive }) => (isActive ? 'active fw-semibold' : '')}>
                <i className="bi bi-pencil-square me-1"></i>
                Editor
              </Nav.Link>
            </Nav>
            <Nav>
              <Nav.Link href="https://github.com" target="_blank">
                <i className="bi bi-github me-1"></i>
                GitHub
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="bg-body-tertiary border-top py-3 mt-auto">
        <Container>
          <div className="text-center text-muted smaller">Built with React, Bootstrap, Leaflet & Tiptap</div>
        </Container>
      </footer>
    </div>
  );
}

export default MainLayout;
