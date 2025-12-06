# Para la Torta

## Documentación Técnica - Josue App

Este documento sirve como guía técnica y resumen del estado actual del proyecto **Josue App**, una aplicación de seguimiento espiritual y pastoral para la IPUC (Sede Bello-Central).

### 1. Stack Tecnológico

- **Core**: React + Vite
- **Lenguaje**: JavaScript (ES6+)
- **Estilos**: SCSS (Sass Modules) + Variables CSS Nativas para temas.
- **Estado Global**: React Context API (`ThemeContext`).
- **Enrutamiento**: Navegación condicional basada en estado (SPA simple sin `react-router` por el momento, manejada en `App.jsx`).
- **Persistencia**: `localStorage` para sesión y preferencias de tema.
- **Iconos**: Emojis y caracteres unicode para mantener la ligereza.

### 2. Arquitectura del Proyecto

La estructura de carpetas sigue un patrón modular y organizado:

- **`src/components/`**: Componentes reutilizables.
  - `common/`: Botones, Inputs, Modales, Cards genéricas.
  - `seguimiento/`: Componentes específicos del flujo de seguimiento (listas, formularios).
  - `configuration/`: Paneles de gestión de usuarios y ministerios.
  - `reports/`: Plantillas y lógica de visualización de informes.
- **`src/pages/`**: Vistas principales de la aplicación.
  - `Login/`: Autenticación.
  - `HomePage/`: Dashboard principal.
  - `SeguimientoIndividualPage/`: Búsqueda y registro de notas por persona.
  - `SeguimientoGrupalPage/`: Vista general de grupos.
  - `MinisterioDetailPage/`: Gestión específica de un ministerio.
  - `RefanesListPage/`: Listado y gestión de Refanes (incluye barrios).
  - `ReportsPage/`: Generador de informes.
  - `ConfigurationPage/`: Panel de administración.
- **`src/services/`**: Lógica de negocio y datos.
  - `authService.js`: Manejo de login y sesión.
  - `mockDataService.js`: **Base de datos simulada**. Contiene todos los datos de prueba (usuarios, ministerios, integrantes, seguimientos).
  - `integrantesService.js`: Servicio para obtener listado de personas.
- **`src/styles/`**: Estilos globales y variables (`_variables.scss`).

### 3. Funcionalidades Implementadas

#### A. Autenticación y Permisos

- Login simulado con usuarios definidos en `MOCK_USERS`.
- **Roles**: Admin, Pastor, Líder, Colaborador.
- **Permisos Granulares**: Sistema de permisos (ej. `can_view_reports`, `can_manage_users`) que controla la visibilidad de módulos.

#### B. Módulo de Seguimiento Individual

- Buscador con autocompletado para encontrar integrantes.
- Historial de notas con fecha y autor.
- Formulario para agregar nuevas notas de seguimiento.

#### C. Módulo de Ministerios y Grupos

- Visualización de ministerios (Alabanza, Ujieres, Refanes, etc.).
- **Refanes**: Lógica especial para manejar "Barrios".
- Listado de integrantes por ministerio.

#### D. Módulo de Informes (Nuevo)

- Acceso exclusivo para Administradores.
- **Tipos de Informe**:
  - **Individual**: Filtrado por persona.
  - **Ministerial**: Filtrado por grupo.
  - **Refanes**: Opción de informe general o desglosado por Barrio.
- **Características de Impresión**:
  - Diseño limpio sin encabezados/pies de página del navegador (`@page { margin: 0 }`).
  - Encabezado oficial IPUC.
  - Botones de acción flotantes que no salen en la impresión.

#### E. Configuración y Administración

- **Gestión de Usuarios**: Crear usuarios, asignar roles y permisos específicos.
- **Gestión de Ministerios**: Crear/Editar ministerios. Lógica para marcar si es "Refam" y gestionar sus barrios.
- **Temas**: Selector de tema Claro/Oscuro (Metal Cepillado) persistente.

### 4. Detalles de UI/UX Recientes

- **Tema Oscuro**: Implementación completa con variables CSS (`--bg-primary`, `--text-primary`, etc.) para alto contraste y legibilidad.
- **Modales**: Diseño estandarizado con botón de cierre minimalista no invasivo.
- **Icono**: Favicon personalizado (Árbol) con fondo transparente.
- **Título**: "Josue App" en la pestaña del navegador.

### 5. Cómo Correr el Proyecto

1.  Asegurarse de tener Node.js instalado.
2.  Instalar dependencias:
    ```bash
    npm install
    ```
3.  Correr servidor de desarrollo:
    ```bash
    npm run dev
    ```
4.  Construir para producción:
    ```bash
    npm run build
    ```

### 6. Notas para el Desarrollador (Para la Torta)

- **Datos Mock**: Actualmente no hay Backend real. Todo persiste en memoria o se reinicia al recargar (salvo lo que guardamos en localStorage como el tema). Para persistencia real, se debe conectar `src/services/` a una API REST o Firebase.
- **Estilos**: Evitar estilos en línea. Usar CSS Modules (`Componente.module.scss`) y las variables globales de `index.css`.
- **Sass**: Se está migrando de `@import` a `@use` para compatibilidad futura.
