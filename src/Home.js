import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Home() {
  return (
    <div>
      {/* Mobile Navbar with Sidebar Toggle */}
      <nav className="navbar navbar-light bg-light d-md-none">
        <div className="container-fluid">
          <button
            className="btn btn-primary"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#sidebar"
          >
            ☰
          </button>
          <span className="navbar-brand">Dashboard</span>
        </div>
      </nav>

      <div className="container-fluid">
        <div className="row">
          {/* Sidebar for md+ screens */}
          <div className="col-md-3 col-lg-2 d-none d-md-block bg-light sidebar p-3 vh-100 border-end">
            <h4>Menu</h4>
            <ul className="nav flex-column">
              <li className="nav-item"><a className="nav-link active" href="#">Dashboard</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Reports</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Billing</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Settings</a></li>
            </ul>
          </div>

          {/* Offcanvas Sidebar for small screens */}
          <div
            className="offcanvas offcanvas-start d-md-none"
            tabIndex="-1"
            id="sidebar"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title">Menu</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
              ></button>
            </div>
            <div className="offcanvas-body">
              <ul className="nav flex-column">
                <li className="nav-item"><a className="nav-link active" href="#">Dashboard</a></li>
                <li className="nav-item"><a className="nav-link" href="#">Reports</a></li>
                <li className="nav-item"><a className="nav-link" href="#">Billing</a></li>
                <li className="nav-item"><a className="nav-link" href="#">Settings</a></li>
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <main className="col-12 col-md-9 col-lg-10 p-4">
            <h2 className="mb-4">Welcome to Dashboard</h2>

            <div className="row">
              <div className="col-sm-6 col-lg-4 mb-3">
                <div className="card text-white bg-primary">
                  <div className="card-body">
                    <h5 className="card-title">Revenue</h5>
                    <p className="card-text">$12,450</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-lg-4 mb-3">
                <div className="card text-white bg-success">
                  <div className="card-body">
                    <h5 className="card-title">New Users</h5>
                    <p className="card-text">321</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-lg-4 mb-3">
                <div className="card text-white bg-warning">
                  <div className="card-body">
                    <h5 className="card-title">Pending Invoices</h5>
                    <p className="card-text">5</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <h4>Recent Activity</h4>
              <ul className="list-group">
                <li className="list-group-item">✔️ John paid invoice #123</li>
                <li className="list-group-item">📄 Q2 report generated</li>
                <li className="list-group-item">❌ Payment failed for invoice #120</li>
              </ul>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default Home;
