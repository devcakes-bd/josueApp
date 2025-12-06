import * as jose from 'jose';
import SHA256 from 'crypto-js/sha256';

// Simula la clave secreta que SOLO el backend conocería.
const secretKey = new TextEncoder().encode('clave-secreta-super-segura-para-josue-app');

/**
 * Simula una llamada a la API de login.
 * @param {string} email - El correo del usuario.
 * @param {string} password - La contraseña en texto plano.
 * @returns {Promise<object>} Una promesa que resuelve con los datos del usuario si el login es exitoso.
 */
export const login = async (email, password) => {
  console.log('Iniciando proceso de login para:', email);

  // --- 1. Preparación del Payload y Token ---

  const hashedPassword = SHA256(password).toString();
  
  // CORRECCIÓN: Usamos un solo payload para el token, más claro.
  const tokenPayload = {
    email: email,
    password: hashedPassword,
    nivelEmpleado: 'admin', // Dato quemado como se especificó.
  };

  const token = await new jose.SignJWT(tokenPayload) // Usamos el payload unificado
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('15m')
    .sign(secretKey);

  // --- 2. Simulación de la llamada a la API (PUT request) ---

  // El cuerpo de nuestra petición PUT contiene el token, como definimos.
  const requestBody = {
    token: token,
  };

  // CORRECCIÓN: Logs más precisos que reflejan la petición real.
  console.log('--- Simulación de Petición API (Login) ---');
  console.log('Método: PUT');
  console.log('Cuerpo (Body - JSON):', requestBody);
  console.log('-----------------------------------------');

  return new Promise((resolve, reject) => {
    setTimeout(async () => { // Hacemos esta función interna asíncrona
      try {
        // Leemos nuestro archivo JSON de respuestas mock
        const response = await fetch('/api/mockApiResponses.json');
        const mockData = await response.json();

        if (email === 'admin@josue.com' && password === 'password123') {
          console.log('API Sim: Autenticación exitosa.');
          resolve(mockData.loginSuccess);
        } else {
          console.log('API Sim: Credenciales inválidas.');
          reject(new Error(mockData.loginError.message));
        }
      } catch (error) {
        console.error("Error al cargar el mock de API", error);
        reject(new Error("Error interno del sistema."));
      }
    }, 1500);
  });
};

/**
 * Simula una llamada a la API de registro de usuario.
 * @param {string} name - El nombre del usuario.
 * @param {string} email - El correo del usuario.
 * @param {string} password - La contraseña en texto plano.
 * @returns {Promise<object>} Una promesa que resuelve con un mensaje de éxito.
 */
export const register = async (name, email, password) => {
    // ... (La función de registro que ya teníamos está perfecta y no necesita cambios)
    console.log('Iniciando proceso de registro para:', name, email);

    const hashedPassword = SHA256(password).toString();
    const tokenPayload = { email, password: hashedPassword };
    const token = await new jose.SignJWT(tokenPayload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .sign(secretKey);

    const bodyPayload = { name: name };

    console.log('--- Simulación de Petición API (Registro) ---');
    console.log('Método: POST (típicamente)');
    console.log('Encabezado (Authorization):', `Bearer ${token}`);
    console.log('Cuerpo (Body - JSON):', bodyPayload);
    console.log('-------------------------------------------');

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email === 'admin@josue.com') {
                console.log('API Sim: El correo ya está registrado.');
                reject(new Error('Este correo electrónico ya se encuentra registrado.'));
            } else {
                console.log('API Sim: Usuario creado exitosamente.');
                resolve({
                    message: '¡Registro exitoso! Ahora puedes iniciar sesión.',
                });
            }
        }, 1500);
    });
};