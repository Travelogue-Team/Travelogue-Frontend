// src/pages/About.jsx
function About() {
  const techStack = [
    { name: 'Vite', version: '7.1.8', desc: 'Next Generation Frontend Tooling' },
    { name: 'React', version: '19.2.0', desc: 'Library for web user interfaces' },
    { name: 'Bootstrap', version: '5.3.8', desc: 'CSS Framework' },
    { name: 'React Router', version: '7.9.3', desc: 'Declarative routing' },
    { name: 'Vitest', version: '3.2.4', desc: 'Blazing fast unit testing' },
    { name: 'ESLint', version: '9.26.0', desc: 'Pluggable JavaScript linter' },
    { name: 'Prettier', version: '3.6.2', desc: 'Opinionated code formatter' },
  ];

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center mb-5">
            <h1 className="display-5 fw-bold">About This Project</h1>
            <p className="lead text-muted">A modern, production-ready React starter template</p>
          </div>

          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Tech Stack</h5>
              <div className="table-responsive">
                <table className="table table-borderless">
                  <tbody>
                    {techStack.map((tech, index) => (
                      <tr key={index}>
                        <td className="fw-medium">{tech.name}</td>
                        <td>
                          <span className="badge bg-secondary bg-opacity-10 text-secondary">{tech.version}</span>
                        </td>
                        <td className="text-muted small">{tech.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Available Scripts</h5>
              <div className="bg-dark text-light rounded p-3">
                <pre className="mb-0 small">
                  <code>{`npm dev          # Start dev server
npm build        # Production build
npm preview      # Preview production build
npm test         # Run tests
npm test:ui      # Run tests with UI
npm lint         # Check linting & formatting
npm lint:fix     # Fix linting & formatting
npm format       # Format with Prettier`}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
