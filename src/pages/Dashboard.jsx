// src/pages/Dashboard.jsx
import StatCard from '../components/StatCard';

function Dashboard() {
  const stats = [
    { title: 'Total Users', value: '12,345', icon: 'people', trend: '12%', trendUp: true, color: 'primary' },
    { title: 'Revenue', value: '$45,678', icon: 'cash-stack', trend: '8%', trendUp: true, color: 'success' },
    { title: 'Orders', value: '1,234', icon: 'cart3', trend: '3%', trendUp: false, color: 'warning' },
    { title: 'Conversion', value: '2.4%', icon: 'graph-up-arrow', trend: '5%', trendUp: true, color: 'info' },
  ];

  const recentActivity = [
    { user: 'Alice Johnson', action: 'New order #1234', time: '2 min ago', status: 'success' },
    { user: 'Bob Smith', action: 'Updated profile', time: '15 min ago', status: 'info' },
    { user: 'Carol White', action: 'Cancelled order #1230', time: '1 hour ago', status: 'danger' },
    { user: 'David Brown', action: 'New subscription', time: '3 hours ago', status: 'success' },
  ];

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Dashboard</h2>
          <p className="text-muted mb-0">Welcome back! Here's your overview.</p>
        </div>
        <button className="btn btn-primary">
          <i className="bi bi-plus-lg me-2"></i>
          New Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="row g-3 mb-4">
        {stats.map((stat, index) => (
          <div key={index} className="col-sm-6 col-xl-3">
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Chart Placeholder */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0 py-3">
              <h5 className="mb-0 fw-bold">Revenue Overview</h5>
            </div>
            <div className="card-body">
              <div className="bg-light rounded p-5 text-center text-muted">
                <i className="bi bi-bar-chart-line fs-1 mb-3 d-block"></i>
                <p className="mb-0">Chart component would go here</p>
                <small>Integrate Recharts, Chart.js, or your preferred library</small>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
              <h5 className="mb-0 fw-bold">Recent Activity</h5>
              <a href="#" className="text-decoration-none small">
                View all
              </a>
            </div>
            <div className="card-body p-0">
              <div className="list-group list-group-flush">
                {recentActivity.map((item, index) => (
                  <div key={index} className="list-group-item px-3 py-3">
                    <div className="d-flex align-items-center">
                      <div className={`rounded-circle bg-${item.status} bg-opacity-10 p-2 me-3`}>
                        <i className={`bi bi-person-circle text-${item.status}`}></i>
                      </div>
                      <div className="flex-grow-1">
                        <p className="mb-0 fw-medium small">{item.user}</p>
                        <p className="mb-0 text-muted smaller">{item.action}</p>
                      </div>
                      <small className="text-muted">{item.time}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Quick Actions</h5>
              <div className="d-flex gap-2 flex-wrap">
                <button className="btn btn-outline-primary">
                  <i className="bi bi-envelope me-2"></i>
                  Send Newsletter
                </button>
                <button className="btn btn-outline-success">
                  <i className="bi bi-download me-2"></i>
                  Export Data
                </button>
                <button className="btn btn-outline-warning">
                  <i className="bi bi-gear me-2"></i>
                  Settings
                </button>
                <button className="btn btn-outline-info">
                  <i className="bi bi-question-circle me-2"></i>
                  Help Center
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
