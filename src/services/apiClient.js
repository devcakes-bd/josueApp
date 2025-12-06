/**
 * Genera un token JWT simulado para las peticiones.
 * @param {string} userType - El tipo de usuario ('admin' o 'user').
 * @returns {string} Un token simulado.
 */
const getMockAuthToken = (userType = 'admin') => {
  // En una app real, este token vendría del estado de la aplicación (después del login).
  const payload = { usuario: 'admin@josue.com', tipo_usuario: userType };
  // Simplemente codificamos en base64 para que parezca un token, no necesita ser un JWT real para el mock.
  return `Bearer mock-jwt-${btoa(JSON.stringify(payload))}`;
};

/**
 * Simula la ejecución de una petición a la API, validando el token.
 * @param {string} method - 'POST', 'PUT', 'DELETE'.
 * @param {object} body - El cuerpo de la petición.
 * @returns {Promise<object>}
 */
const simulateRequest = (method, body) => {
  return new Promise((resolve, reject) => {
    console.log(`--- Simulación de Petición API ---`);
    console.log(`Método: ${method}`);

    // Generamos un token de admin para la simulación
    const token = getMockAuthToken('admin');
    console.log(`Encabezado (Authorization):`, token);

    // 1. Simulación de la validación del Token
    const tokenParts = token.split('mock-jwt-')[1];
    const decoded = JSON.parse(atob(tokenParts));

    if (decoded.tipo_usuario !== 'admin') {
      console.error('API Sim: Acceso denegado. Se requiere rol de administrador.');
      return reject(new Error('Acceso denegado. Se requiere rol de administrador.'));
    }
    
    console.log('API Sim: Token de administrador validado.');
    console.log('Cuerpo (Body - JSON):', body);
    console.log('---------------------------------');

    setTimeout(() => {
      // 2. Simulación de la respuesta del backend
      let responseMessage = '';
      switch (method) {
        case 'POST':
          responseMessage = 'Recurso creado exitosamente.';
          break;
        case 'PUT':
          responseMessage = 'Recurso actualizado exitosamente.';
          break;
        case 'DELETE':
          responseMessage = 'Recurso eliminado exitosamente.';
          break;
        default:
          responseMessage = 'Operación exitosa.';
      }
      resolve({ success: true, message: responseMessage, data: body });
    }, 1000);
  });
};

// Exportamos un objeto con los métodos que simularán nuestras peticiones
export const apiClient = {
  post: (body) => simulateRequest('POST', body),
  put: (body) => simulateRequest('PUT', body),
  delete: () => simulateRequest('DELETE', {}),
};