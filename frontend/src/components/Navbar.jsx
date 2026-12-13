function Navbar() {
  return (
    <header className="navbar navbar-light bg-white border-bottom shadow-sm py-3">
      <div className="container">
        <div className="d-flex align-items-center gap-3 text-wrap">
          <div
            className="d-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-3 flex-shrink-0"
            style={{ width: '40px', height: '40px' }}
          >
            <i className="bi bi-grid-1x2-fill fs-5" aria-hidden="true"></i>
          </div>
          <div>
            <span className="navbar-brand mb-0 p-0 h1 d-block fs-5 fw-bold text-dark lh-sm text-wrap">
              PostBoard
            </span>
            <span className="text-muted small d-block lh-sm">
              Content Management Dashboard
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
