// src/components/Navbar.jsx
const Navbar = ({ nombreUsuario = "Estudiante", onLogout }) => {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm mb-4 py-3"
      style={{
        background: "linear-gradient(90deg, #002855 0%, #004080 100%)",
        borderBottom: "3px solid #00a8e8",
      }}
    >
      <div className="container">
        {/* Marca e Identidad */}
        <a className="navbar-brand d-flex align-items-center gap-3" href="#inicio">
          <div
            className="d-flex align-items-center justify-content-center rounded-3 bg-white text-primary shadow-sm"
            style={{ width: "42px", height: "42px" }}
          >
            <i className="fas fa-graduation-cap fs-5" style={{ color: "#002855" }}></i>
          </div>
          <div className="d-flex flex-column">
            <span className="fw-bold fs-5 lh-1 tracking-tight">SENATI</span>
            <small className="text-white-50" style={{ fontSize: "0.78rem" }}>
              Sistema de Matrícula
            </small>
          </div>
        </a>

        {/* Perfil y Acción */}
        <div className="d-flex align-items-center gap-3">
          <div className="d-none d-md-flex align-items-center text-white-50 small pe-2 border-end border-secondary">
            <i className="fas fa-user-circle fs-5 me-2 text-light"></i>
            <span>Hola, <strong className="text-white">{nombreUsuario}</strong></span>
          </div>

          <button
            onClick={onLogout}
            className="btn btn-outline-light btn-sm px-3 py-2 rounded-pill d-flex align-items-center gap-2 fw-medium"
          >
            <i className="fas fa-sign-out-alt"></i>
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;