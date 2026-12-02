const AlumnoCard = ({ id, nombre, carrera, estado, onEdit, onDelete }) => {
  const esMatriculado = estado === 'Matriculado';

  // Genera las iniciales del alumno para el avatar
  const iniciales = nombre
    ? nombre
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'AL';

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div
        className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden"
        style={{
          borderTop: `4px solid ${esMatriculado ? '#198754' : '#6c757d'}`,
        }}
      >
        <div className="card-body p-4 d-flex flex-column justify-content-between">
          {/* Cabecera con Avatar, Nombre y Carrera */}
          <div className="d-flex align-items-start gap-3 mb-3">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0 shadow-sm"
              style={{
                width: '46px',
                height: '46px',
                backgroundColor: '#002855',
                fontSize: '0.95rem',
              }}
            >
              {iniciales}
            </div>

            <div className="overflow-hidden">
              <h5
                className="card-title fw-bold mb-1 text-truncate"
                style={{ color: '#002855' }}
                title={nombre}
              >
                {nombre}
              </h5>
              <p className="card-subtitle text-muted small mb-0 d-flex align-items-center gap-1">
                <i className="fas fa-book-open text-secondary"></i>
                <span className="text-truncate" title={carrera}>
                  {carrera}
                </span>
              </p>
            </div>
          </div>

          {/* Pie de tarjeta con Estado y Botones con texto */}
          <div className="pt-3 border-top d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2">
            <span
              className={`badge rounded-pill px-3 py-2 fw-medium d-flex align-items-center gap-1 ${
                esMatriculado
                  ? 'bg-success-subtle text-success border border-success-subtle'
                  : 'bg-secondary-subtle text-secondary border border-secondary-subtle'
              }`}
            >
              <i
                className={`fas ${
                  esMatriculado ? 'fa-check-circle' : 'fa-clock'
                }`}
              ></i>
              {estado}
            </span>

            <div className="d-flex gap-2">
              <button
                onClick={() => onEdit && onEdit(id)}
                className="btn btn-sm btn-outline-warning text-dark fw-medium px-2 py-1 d-flex align-items-center gap-1"
              >
                <i className="fas fa-edit"></i>
                <span>Editar</span>
              </button>

              <button
                onClick={() => onDelete && onDelete(id)}
                className="btn btn-sm btn-outline-danger fw-medium px-2 py-1 d-flex align-items-center gap-1"
              >
                <i className="fas fa-trash-alt"></i>
                <span>Eliminar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumnoCard;
