import { useState, useCallback } from 'react';
import { simulateApiCall } from '../utils';
import { DASHBOARD_CONFIG } from '../constants';

/**
 * Hook personalizado para manejar los datos del usuario
 * @returns {Object} - Objeto con estados y funciones para manejar datos del usuario
 */
export const useUserData = () => {
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  /**
   * Carga los datos del usuario
   */
  const loadUserData = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);
    setUserData(null);

    try {
      // Simulamos una petición con delay
      await simulateApiCall(DASHBOARD_CONFIG.LOADING_DELAY);
      
      // Usamos los datos mock del usuario
      setUserData(DASHBOARD_CONFIG.MOCK_USER);
    } catch (error) {
      setHasError(true);
      console.error('Error al cargar datos del usuario:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Resetea todos los estados
   */
  const resetData = useCallback(() => {
    setUserData(null);
    setIsLoading(false);
    setHasError(false);
  }, []);

  return {
    userData,
    isLoading,
    hasError,
    loadUserData,
    resetData
  };
};
