// src/pages/Home.jsx
import { Link } from 'react-router-dom';

function Home() {
  const features = [
    {
      icon: 'lightning-charge',
      title: 'Lightning Fast',
      description: 'Built on Vite for instant HMR and optimized builds.',
    },
    {
      icon: 'palette',
      title: 'Bootstrap 5',
      description: 'Modern, responsive UI components with Bootstrap 5.3.',
    },
    {
      icon: 'check-circle',
      title: 'Fully Tested',
      description: 'Vitest + React Testing Library for confident development.',
    },
    {
      icon: 'shield-check',
      title: 'Code Quality',
      description: 'ESLint + Prettier for consistent, clean code.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">Modern React Starter</h1>
              <p className="lead mb-4 opacity-75">
                Production-ready template with Vite, Bootstrap, and comprehensive tooling for testing, linting, and
                formatting.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/dashboard" className="btn btn-light btn-lg rounded-pill px-4">
                  <i className="bi bi-rocket-takeoff me-2"></i>
                  Get Started
                </Link>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light btn-lg rounded-pill px-4"
                >
                  <i className="bi bi-github me-2"></i>
                  View Source
                </a>
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <div className="bg-white bg-opacity-10 rounded-4 p-5 text-center">
                <i className="bi bi-code-square display-1 opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Everything You Need</h2>
            <p className="text-muted">Pre-configured with modern best practices</p>
          </div>
          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm hover-shadow transition-all">
                  <div className="card-body text-center p-4">
                    <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                      <i className={`bi bi-${feature.icon} fs-2 text-primary`}></i>
                    </div>
                    <h5 className="card-title fw-bold">{feature.title}</h5>
                    <p className="card-text text-muted small">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-light py-5">
        <div className="container text-center py-4">
          <h3 className="fw-bold mb-3">Ready to build something amazing?</h3>
          <p className="text-muted mb-4">Start developing with hot reload and instant feedback.</p>
          <code className="bg-dark text-success px-4 py-3 rounded d-inline-block">pnpm dev</code>
        </div>
      </section>
    </div>
  );
}

export default Home;
