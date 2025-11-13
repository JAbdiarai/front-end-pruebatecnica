# Prueba Técnica - Frontend

Aplicación frontend desarrollada con React, TypeScript, Vite y Tailwind CSS para gestión de transacciones.

## 🚀 Tecnologías

- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de estilos
- **React Router DOM** - Enrutamiento
- **React Hook Form** - Manejo de formularios
- **Yup** - Validación de esquemas
- **Axios** - Cliente HTTP

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn
- Backend API corriendo en `https://localhost:3000`

## 🔧 Instalación

1. **Clonar el repositorio**
```bash
git clone [<url-del-repositorio>](https://github.com/JAbdiarai/front-end-pruebatecnica.git)
cd prueba-tecnica-front-end
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configuración del Backend**

Asegúrate de que el backend esté corriendo en `https://localhost:3000`. El proxy de Vite está configurado para redirigir las peticiones `/api` al backend con soporte SSL.

Si necesitas cambiar la URL del backend, edita `vite.config.ts`:
```typescript
proxy: {
  '/api': {
    target: 'https://localhost:3000', // Cambia esta URL
    changeOrigin: true,
    secure: false
  }
}
```

## 🚀 Ejecución

### Modo Desarrollo
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 👤 Credenciales de Acceso

**Email:** admin@example.com  
**Password:** Admin123!


## 🎨 Características

- ✅ Autenticación con JWT
- ✅ Gestión de transacciones (CRUD)
- ✅ Validación de formularios con Yup
- ✅ Dark theme
- ✅ Diseño responsive
- ✅ Manejo de errores
- ✅ Proxy configurado para SSL

## 🔐 Seguridad

- Tokens JWT almacenados en localStorage
- Interceptor de Axios para agregar tokens automáticamente
- Certificados SSL soportados (secure: false en desarrollo)
