// Constantes de la aplicación
export const APP_CONFIG = {
  APP_NAME: 'Mini Dashboard',
  VERSION: '1.0.0',
  AUTHOR: 'Juan Sebastián Quinto',
  UNIVERSITY: 'Universidad Libre',
  SUBJECT: 'Programación Web'
};

// Constantes para el Dashboard
export const DASHBOARD_CONFIG = {
  LOADING_DELAY: 2000, // 2 segundos
  MOCK_USER: {
    name: "María González",
    email: "maria.gonzalez@empresa.com",
    role: "Desarrolladora Frontend",
    avatar: "👩‍💻",
    joinDate: "Agosto 2025",
    department: "Tecnología"
  }
};

// Estados del Dashboard
export const DASHBOARD_STATES = {
  EMPTY: 'empty',
  LOADING: 'loading',
  LOADED: 'loaded',
  ERROR: 'error'
};
