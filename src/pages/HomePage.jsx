import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

function HomePage() {
  const features = [
    {
      icon: 'bi-map',
      title: 'Interactive Maps',
      description:
        'Explore locations with Leaflet-powered interactive maps. Includes markers, popups, and custom styling.',
      link: '/map',
      color: 'success',
    },
    {
      icon: 'bi-pencil-square',
      title: 'Rich Text Editor',
      description: 'Create and edit content with Tiptap rich text editor. Supports formatting, lists, and more.',
      link: '/editor',
      color: 'primary',
    },
    {
      icon: 'bi-bootstrap',
      title: 'Bootstrap UI',
      description: 'Responsive design with React Bootstrap components. Mobile-first approach with clean aesthetics.',
      link: '#',
      color: 'info',
    },
  ];

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">Welcome to StarterApp</h1>
        <p className="lead text-muted">
          A modern React starter template with Bootstrap, Leaflet Maps, and Tiptap Editor
        </p>
      </div>

      <Row className="g-4">
        {features.map((feature, index) => (
          <Col md={4} key={index}>
            <Card className="h-100 hover-shadow border-0">
              <Card.Body className="text-center p-4">
                <div className={`mb-3`}>
                  <i className={`bi ${feature.icon} display-4 text-${feature.color}`}></i>
                </div>
                <Card.Title className="fw-bold">{feature.title}</Card.Title>
                <Card.Text className="text-muted">{feature.description}</Card.Text>
                <Button variant={feature.color} as={Link} to={feature.link} className="mt-auto">
                  Explore <i className="bi bi-arrow-right ms-1"></i>
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="mt-5">
        <Col>
          <Card className="border-0 bg-light">
            <Card.Body className="p-4">
              <h5 className="fw-bold mb-3">
                <i className="bi bi-info-circle me-2"></i>
                Getting Started
              </h5>
              <p className="mb-0">
                This project is configured with Vite, React 19, ESLint, Prettier, and Vitest. Use the navigation above
                to explore the Map and Editor features, or modify the components in <code>src/pages/</code> to build
                your application.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default HomePage;
