import React from 'react';
import '../../assets/styles/Dashboard.css';
import { useUserData } from '../../hooks/useUserData';

const Dashboard = () => {
  // Usamos el hook personalizado para manejar los datos del usuario
  const { userData, isLoading, hasError, loadUserData, resetData } = useUserData();

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <header className="dashboard-header">
          <h1 className="dashboard-title">
            <span className="dashboard-icon">📊</span>
            Dashboard de Usuario
          </h1>
          <p className="dashboard-subtitle">
            Gestiona y visualiza la información del usuario
          </p>
        </header>

        <div className="dashboard-content">
          {/* Estado inicial: Sin datos */}
          {!userData && !isLoading && !hasError && (
            <div className="dashboard-empty-state">
              <div className="empty-state-icon">👤</div>
              <h3 className="empty-state-title">No hay datos cargados</h3>
              <p className="empty-state-description">
                Haz clic en el botón para cargar la información del usuario
              </p>
              <button 
                className="btn btn-primary"
                onClick={loadUserData}
              >
                <span className="btn-icon">📥</span>
                Cargar Datos
              </button>
            </div>
          )}

          {/* Estado de carga */}
          {isLoading && (
            <div className="dashboard-loading-state">
              <div className="loading-spinner">
                <div className="spinner"></div>
              </div>
              <h3 className="loading-title">Cargando datos...</h3>
              <p className="loading-description">
                Por favor espera mientras obtenemos la información
              </p>
            </div>
          )}

          {/* Estado con datos cargados */}
          {userData && !isLoading && (
            <div className="dashboard-data-state">
              <div className="user-profile">
                <div className="user-avatar">
                  <span className="avatar-icon">{userData.avatar}</span>
                </div>
                <div className="user-info">
                  <h2 className="user-name">{userData.name}</h2>
                  <p className="user-email">{userData.email}</p>
                  <span className="user-role">{userData.role}</span>
                </div>
              </div>

              <div className="user-details">
                <div className="detail-item">
                  <span className="detail-label">Departamento:</span>
                  <span className="detail-value">{userData.department}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Fecha de ingreso:</span>
                  <span className="detail-value">{userData.joinDate}</span>
                </div>
              </div>

              <div className="dashboard-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={resetData}
                >
                  <span className="btn-icon">🔄</span>
                  Recargar
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={loadUserData}
                >
                  <span className="btn-icon">🔄</span>
                  Actualizar Datos
                </button>
              </div>
            </div>
          )}

          {/* Estado de error */}
          {hasError && !isLoading && (
            <div className="dashboard-error-state">
              <div className="error-icon">⚠️</div>
              <h3 className="error-title">Error al cargar datos</h3>
              <p className="error-description">
                Hubo un problema al obtener la información del usuario
              </p>
              <button 
                className="btn btn-primary"
                onClick={loadUserData}
              >
                <span className="btn-icon">🔄</span>
                Intentar de nuevo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
