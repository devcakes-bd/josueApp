import Papa from 'papaparse';
import { apiClient } from './apiClient';
import { MOCK_INTEGRANTES } from './mockDataService';

/**
 * (GET) Obtiene todos los integrantes.
 * Intenta leer del CSV, si falla o está vacío, usa datos mockeados.
 */
export const getAllIntegrantes = () => {
  return new Promise((resolve, reject) => {
    Papa.parse('/data/integrantes.csv', {
      download: true,
      header: true,
      complete: (results) => {
        if (results.data && results.data.length > 0) {
          // Filtrar filas vacías si las hay
          const validData = results.data.filter(i => i.id || i.numero_documento);
          if (validData.length > 0) {
            resolve(validData);
          } else {
            console.warn("CSV sin datos válidos, usando mocks.");
            resolve(MOCK_INTEGRANTES);
          }
        } else {
          console.warn("CSV vacío, usando mocks.");
          resolve(MOCK_INTEGRANTES);
        }
      },
      error: (error) => {
        console.warn("Error al leer CSV, usando datos mockeados:", error);
        resolve(MOCK_INTEGRANTES);
      }
    });
  });
};

/**
 * (POST) Crea un nuevo integrante.
 * @param {object} integranteData - Los datos del nuevo integrante.
 */
export const createIntegrante = (integranteData) => {
  return apiClient.post(integranteData);
};

/**
 * (PUT) Actualiza un integrante existente.
 * @param {string|number} id - El ID del integrante a actualizar.
 * @param {object} integranteData - Los nuevos datos del integrante.
 */
export const updateIntegrante = (id, integranteData) => {
  // El ID iría típicamente en la URL, pero lo incluimos en el body para la simulación.
  return apiClient.put({ id, ...integranteData });
};

/**
 * (DELETE) Elimina un integrante.
 * @param {string|number} id - El ID del integrante a eliminar.
 */
export const deleteIntegrante = (id) => {
  // Normalmente solo se enviaría el ID en la URL.
  return apiClient.delete();
};