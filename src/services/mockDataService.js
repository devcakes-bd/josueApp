// Datos simulados de integrantes (en caso de que falle la carga del CSV o para pruebas rápidas)
export const MOCK_INTEGRANTES = [
  {
    id: 1,
    primer_nombre: "Juan",
    primer_apellido: "Perez",
    numero_documento: "1001",
    telefono: "3001234567",
  },
  {
    id: 2,
    primer_nombre: "Maria",
    primer_apellido: "Gomez",
    numero_documento: "1002",
    telefono: "3109876543",
  },
  {
    id: 3,
    primer_nombre: "Carlos",
    primer_apellido: "Lopez",
    numero_documento: "1003",
    telefono: "3204567890",
  },
  {
    id: 4,
    primer_nombre: "Ana",
    primer_apellido: "Martinez",
    numero_documento: "1004",
    telefono: "3012345678",
  },
  {
    id: 5,
    primer_nombre: "Luis",
    primer_apellido: "Rodriguez",
    numero_documento: "1005",
    telefono: "3115678901",
  },
];

// Datos simulados de historial de seguimientos
// Estructura: { id, integranteId, fecha, autor, observacion }
let MOCK_SEGUIMIENTOS = [
  {
    id: 1,
    integranteId: 1,
    fecha: "2023-10-01",
    autor: "Pastor Josue",
    observacion: "Se realizó visita pastoral. El hermano se encuentra animado.",
  },
  {
    id: 2,
    integranteId: 1,
    fecha: "2023-10-15",
    autor: "Lider Grupo",
    observacion: "Asistió al grupo de oración puntualmente.",
  },
  {
    id: 3,
    integranteId: 2,
    fecha: "2023-10-05",
    autor: "Pastor Josue",
    observacion: "Solicitó consejería matrimonial.",
  },
  {
    id: 4,
    integranteId: 3,
    fecha: "2023-10-20",
    autor: "Lider Jóvenes",
    observacion: "Participó en la actividad de integración.",
  },
];

/**
 * Obtiene el historial de seguimientos de un integrante.
 * @param {string|number} integranteId
 * @returns {Promise<Array>}
 */
export const MOCK_MINISTERIOS = [
  { id: 1, nombre: 'Alabanza', descripcion: 'Ministerio de adoración y música.', icono: '🎵' },
  { id: 2, nombre: 'Ujieres', descripcion: 'Servicio y orden en el culto.', icono: '👋' },
  { id: 3, nombre: 'Decom', descripcion: 'Departamento de Comunicaciones.', icono: '📡' },
  { id: 4, nombre: 'Escuela Dominical', descripcion: 'Enseñanza bíblica para todas las edades.', icono: '📚' },
  { id: 5, nombre: 'Evangelismo', descripcion: 'Predicación y alcance de almas.', icono: '📢' },
  { id: 6, nombre: 'Dorcas', descripcion: 'Ministerio de mujeres y labor social.', icono: '👩' },
  { id: 7, nombre: 'Damas Jóvenes', descripcion: 'Grupo de mujeres jóvenes.', icono: '👧' },
  { id: 8, nombre: 'Serenatas', descripcion: 'Ministerio musical de serenatas.', icono: '🎸' },
  { id: 9, nombre: 'Recién Bautizados', descripcion: 'Seguimiento a nuevos creyentes.', icono: '🕊️' },
  { 
    id: 10, 
    nombre: 'Refanes', 
    descripcion: 'Reuniones Familiares de Amistad (Por Barrios).', 
    icono: '🏘️',
    esRefam: true,
    barrios: ['Bello Centro', 'Niquía', 'Cabañas', 'Paris', 'Fontidueño', 'Trapiche', 'Valadares', 'Santa Ana']
  },
  { id: 11, nombre: 'Atención al Altar', descripcion: 'Servicio en el altar y ministración.', icono: '🙏' },
  { id: 12, nombre: 'Junta Local', descripcion: 'Liderazgo y administración local.', icono: '👔' },
  { id: 13, nombre: 'Obra Social', descripcion: 'Ayuda a necesitados y comunidad.', icono: '🤝' },
  { id: 14, nombre: 'Obra Carcelaria', descripcion: 'Evangelismo en prisiones.', icono: '⛓️' },
];

export const MOCK_SEGUIMIENTOS_GRUPALES = [
  { id: 1, ministerioId: 1, fecha: '2023-11-01', autor: 'Pastor', observacion: 'Ensayo general muy productivo.' },
  { id: 2, ministerioId: 1, fecha: '2023-11-15', autor: 'Líder Alabanza', observacion: 'Se requieren nuevos cables para micrófonos.' },
  { id: 3, ministerioId: 'Refanes - Niquía', fecha: '2023-11-10', autor: 'Líder Refam', observacion: 'Asistencia récord en la reunión del viernes.' },
];

export const getMinisterios = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_MINISTERIOS);
    }, 500);
  });
};

export const getSeguimientosByMinisterio = (ministerioId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const seguimientos = MOCK_SEGUIMIENTOS_GRUPALES.filter(s => s.ministerioId === ministerioId);
      resolve(seguimientos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha)));
    }, 600);
  });
};

export const saveSeguimientoMinisterio = (seguimiento) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newSeguimiento = {
        ...seguimiento,
        id: Date.now(),
        fecha: new Date().toISOString().split('T')[0]
      };
      MOCK_SEGUIMIENTOS_GRUPALES.push(newSeguimiento);
      resolve(newSeguimiento);
    }, 1000);
  });
};

// --- GESTIÓN DE USUARIOS Y CONFIGURACIÓN ---

export const MOCK_USERS = [
  { id: 1, nombre: 'Pastor Josué', email: 'pastor@ipuc.org', rol: 'Admin', permisos: ['admin_total'] },
  { id: 2, nombre: 'Líder Alabanza', email: 'alabanza@ipuc.org', rol: 'Usuario', permisos: ['ver_seguimientos', 'crear_notas'] },
  { id: 3, nombre: 'Secretaria', email: 'secretaria@ipuc.org', rol: 'Usuario', permisos: ['ver_seguimientos'] },
  { id: 4, nombre: 'Hermano Juan', email: 'juan@ipuc.org', rol: 'Usuario', permisos: [] },
  { id: 5, nombre: 'Hermana Maria', email: 'maria@ipuc.org', rol: 'Usuario', permisos: [] },
  { id: 6, nombre: 'Líder Jóvenes', email: 'jovenes@ipuc.org', rol: 'Usuario', permisos: ['ver_seguimientos', 'crear_notas'] },
  // Usuario que coincide con el login mockeado
  { id: 7, nombre: 'Pastor General', email: 'admin@josue.com', rol: 'Admin', permisos: ['admin_total'] },
];

export const getUsers = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_USERS), 500);
  });
};

export const updateUserPermissions = (userId, newPermissions) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.id === userId);
      if (user) {
        user.permisos = newPermissions;
        // Lógica simple para actualizar rol basado en permisos (opcional)
        user.rol = newPermissions.includes('admin_total') ? 'Admin' : 'Usuario';
      }
      resolve(user);
    }, 500);
  });
};

// --- CRUD MINISTERIOS ---

export const createMinisterio = (ministerio) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newMinisterio = { ...ministerio, id: Date.now() };
      MOCK_MINISTERIOS.push(newMinisterio);
      resolve(newMinisterio);
    }, 800);
  });
};

export const updateMinisterio = (id, updatedData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = MOCK_MINISTERIOS.findIndex(m => m.id === id);
      if (index !== -1) {
        MOCK_MINISTERIOS[index] = { ...MOCK_MINISTERIOS[index], ...updatedData };
        resolve(MOCK_MINISTERIOS[index]);
      } else {
        resolve(null);
      }
    }, 800);
  });
};

export const deleteMinisterio = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = MOCK_MINISTERIOS.findIndex(m => m.id === id);
      if (index !== -1) {
        MOCK_MINISTERIOS.splice(index, 1);
        resolve(true);
      } else {
        resolve(false);
      }
    }, 800);
  });
};

export const getSeguimientosByIntegrante = (integranteId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const historial = MOCK_SEGUIMIENTOS.filter(
        (s) => s.integranteId == integranteId
      );
      // Ordenar por fecha descendente (más reciente primero)
      historial.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
      resolve(historial);
    }, 300); // Simular latencia
  });
};

/**
 * Guarda un nuevo seguimiento.
 * @param {object} seguimientoData { integranteId, autor, observacion }
 * @returns {Promise<object>}
 */
export const saveSeguimiento = (seguimientoData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newSeguimiento = {
        id: Date.now(),
        fecha: new Date().toLocaleDateString("es-CO"), // Fecha actual formato local
        ...seguimientoData,
      };
      MOCK_SEGUIMIENTOS.push(newSeguimiento);
      resolve(newSeguimiento);
    }, 500); // Simular latencia de red
  });
};
