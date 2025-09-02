# Mini Dashboard

Un dashboard moderno y profesional construido con React, desarrollado como proyecto para la asignatura de **Programación Web** de la **Universidad Libre**. Este proyecto está diseñado para mostrar información de usuario con una interfaz elegante y animaciones suaves, demostrando las mejores prácticas en desarrollo web frontend.

🔗 **Repositorio**: [https://github.com/0xjuans/mini-dashboard](https://github.com/0xjuans/mini-dashboard)

## 📚 Información del Proyecto

- **Asignatura**: Programación Web
- **Universidad**: Universidad Libre
- **Desarrollado por**: Juan Sebastián Quinto
- **Tecnología Principal**: React 19.1.1
- **Propósito**: Demostrar competencias en desarrollo frontend moderno

## 🌐 Demo en Vivo

Para ver el proyecto en funcionamiento, puedes:

1. **Clonar y ejecutar localmente** (ver sección de instalación)
2. **Ver el código fuente** en [GitHub](https://github.com/0xjuans/mini-dashboard)
3. **Revisar la captura de pantalla** mostrada abajo

## 🚀 Características

- **Interfaz Moderna**: Diseño limpio con animaciones CSS y efectos visuales
- **Estados de Carga**: Manejo elegante de estados de carga, error y datos vacíos
- **Arquitectura Limpia**: Estructura de carpetas organizada siguiendo mejores prácticas
- **Hooks Personalizados**: Lógica reutilizable encapsulada en hooks
- **Responsive**: Diseño adaptable a diferentes tamaños de pantalla
- **Código Limpio**: Implementación de principios SOLID y buenas prácticas

## 📱 Captura de Pantalla

![Mini Dashboard - Vista en iPad](src/assets/img/iPad-Air-4-localhost.png)

*Vista del Mini Dashboard ejecutándose en un iPad Air 4, mostrando la interfaz responsive y el diseño moderno del proyecto.*

## 📁 Estructura del Proyecto

```
src/
├── assets/
│   ├── img/             # Imágenes del proyecto
│   │   └── iPad-Air-4-localhost.png
│   └── styles/          # Archivos CSS organizados
│       ├── App.css
│       ├── index.css
│       └── Dashboard.css
├── components/
│   └── ui/              # Componentes de interfaz
│       └── Dashboard.jsx
├── hooks/               # Hooks personalizados
│   └── useUserData.js
├── utils/               # Funciones utilitarias
│   └── index.js
├── constants/           # Constantes de la aplicación
│   └── index.js
├── App.js              # Componente principal
├── index.js            # Punto de entrada
└── reportWebVitals.js  # Métricas de rendimiento
```

## 🛠️ Tecnologías Utilizadas

- **React 19.1.1** - Biblioteca principal para la interfaz de usuario
- **React DOM** - Renderizado en el navegador
- **CSS3** - Estilos y animaciones avanzadas
- **JavaScript ES6+** - Lógica de la aplicación con características modernas
- **Create React App** - Herramienta de configuración y build

## 🚀 Instalación y Uso

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/0xjuans/mini-dashboard.git
   cd mini-dashboard
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm start
   ```
   La aplicación se abrirá en [http://localhost:3000](http://localhost:3000)

4. **Construir para producción**
   ```bash
   npm run build
   ```

## 📋 Scripts Disponibles

- `npm start` - Ejecuta la aplicación en modo desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run eject` - Expone la configuración de webpack (irreversible)

## 🎨 Características del Dashboard

### Estados del Componente
- **Estado Vacío**: Muestra un mensaje y botón para cargar datos
- **Estado de Carga**: Spinner animado con mensaje informativo
- **Estado con Datos**: Muestra la información del usuario de forma elegante
- **Estado de Error**: Manejo de errores con opción de reintentar

### Funcionalidades Implementadas
- Carga simulada de datos con delay configurable
- Botones de acción para cargar y recargar datos
- Animaciones suaves y transiciones CSS
- Diseño responsive y accesible (ver captura de pantalla arriba)
- Manejo de estados con React Hooks
- Separación de responsabilidades (hooks, utils, constants)
- Interfaz optimizada para dispositivos móviles y tablets

## 🔧 Configuración

Las constantes de la aplicación se encuentran en `src/constants/index.js`:

- `APP_CONFIG`: Configuración general de la aplicación
- `DASHBOARD_CONFIG`: Configuración específica del dashboard
- `DASHBOARD_STATES`: Estados disponibles del dashboard

## 🎯 Objetivos de Aprendizaje Cumplidos

Este proyecto demuestra el dominio de los siguientes conceptos de Programación Web:

- ✅ **React Fundamentals**: Componentes, props, estado, hooks
- ✅ **Arquitectura de Aplicaciones**: Separación de responsabilidades
- ✅ **Manejo de Estado**: useState, useCallback, hooks personalizados
- ✅ **CSS Moderno**: Animaciones, transiciones, diseño responsive
- ✅ **Estructura de Proyectos**: Organización profesional de carpetas
- ✅ **Buenas Prácticas**: Código limpio, nomenclatura, documentación
- ✅ **Herramientas de Desarrollo**: npm, Create React App, ESLint

## 📝 Funcionalidades Técnicas

### Hooks Personalizados
- `useUserData`: Maneja el estado de carga de datos del usuario
- Implementa patrones de manejo de estado asíncrono
- Demuestra reutilización de lógica entre componentes

### Utilidades
- `simulateApiCall`: Simula peticiones HTTP con delay
- `formatDate`: Formateo de fechas
- `isValidEmail`: Validación de emails
- `generateId`: Generación de IDs únicos

### Arquitectura
- Separación clara entre presentación y lógica
- Componentes reutilizables y modulares
- Estructura escalable para futuras funcionalidades

## 🎨 Diseño y UX

- **Paleta de Colores**: Colores modernos y profesionales
- **Tipografía**: Fuentes legibles y jerarquía clara
- **Animaciones**: Transiciones suaves y feedback visual
- **Responsive**: Adaptable a móviles, tablets y desktop
- **Accesibilidad**: Contraste adecuado y navegación por teclado

## 📚 Conceptos de Programación Web Aplicados

1. **Frontend Development**: React, JavaScript ES6+, CSS3
2. **Component Architecture**: Componentes funcionales y hooks
3. **State Management**: Manejo local de estado con React
4. **Styling**: CSS moderno con animaciones y responsive design
5. **Project Structure**: Organización profesional de código
6. **Development Tools**: npm, package.json, scripts de build
7. **Code Quality**: ESLint, buenas prácticas de nomenclatura

## 🚀 Próximas Mejoras

- [ ] Integración con API real (fetch/axios)
- [ ] Autenticación de usuarios
- [ ] Persistencia de datos (localStorage)
- [ ] Temas claro/oscuro
- [ ] Más componentes de UI reutilizables
- [ ] Tests unitarios con Jest
- [ ] Documentación de componentes con Storybook
- [ ] PWA (Progressive Web App)

