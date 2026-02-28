// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center text-center">
        <div className="col-md-6">
          <h1 className="display-1 fw-bold text-primary">404</h1>
          <h2 className="mb-3">Page Not Found</h2>
          <p className="text-muted mb-4">The page you're looking for doesn't exist or has been moved.</p>
          <Link to="/" className="btn btn-primary rounded-pill px-4">
            <i className="bi bi-house-door me-2"></i>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
