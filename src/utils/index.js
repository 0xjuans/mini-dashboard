// Utilidades generales de la aplicación

/**
 * Simula una petición HTTP con delay
 * @param {number} delay - Tiempo de delay en milisegundos
 * @returns {Promise} - Promise que se resuelve después del delay
 */
export const simulateApiCall = (delay = 2000) => {
  return new Promise(resolve => setTimeout(resolve, delay));
};

/**
 * Formatea una fecha para mostrar
 * @param {Date|string} date - Fecha a formatear
 * @returns {string} - Fecha formateada
 */
export const formatDate = (date) => {
  const dateObj = new Date(date);
  return dateObj.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Valida si un email es válido
 * @param {string} email - Email a validar
 * @returns {boolean} - True si es válido, false si no
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Genera un ID único
 * @returns {string} - ID único
 */
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};
