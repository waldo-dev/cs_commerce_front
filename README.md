# ChilSmart Commerce - Panel de Administración

Plataforma frontend para que dueños de tiendas online puedan administrar sus tiendas, productos, categorías y más.

## 🚀 Tecnologías

- **Next.js 14** - Framework de React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **Axios** - Cliente HTTP para API
- **Lucide React** - Iconos

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn
- API backend corriendo en `http://localhost:5000` (o configurar en `.env.local`)

## 🛠️ Instalación

1. Instala las dependencias:

```bash
npm install
```

2. Configura las variables de entorno:

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

3. Ejecuta el servidor de desarrollo:

```bash
npm run dev
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
front/
├── app/
│   ├── (dashboard)/       # Rutas protegidas para administradores de tienda
│   │   ├── layout.tsx    # Layout con protección de rol
│   │   ├── page.tsx       # Dashboard de tienda
│   │   ├── productos/     # Página de productos
│   │   ├── categorias/    # Página de categorías
│   │   ├── ordenes/       # Página de órdenes
│   │   ├── tienda/        # Configuración de tienda
│   │   └── configuracion/ # Configuración general
│   ├── (platform)/        # Rutas protegidas para administradores de plataforma
│   │   ├── layout.tsx    # Layout con protección de rol
│   │   ├── page.tsx       # Dashboard de plataforma
│   │   ├── tiendas/       # Gestión de todas las tiendas
│   │   ├── usuarios/      # Gestión de todos los usuarios
│   │   └── configuracion/ # Configuración de plataforma
│   ├── login/             # Página de login
│   ├── register/          # Página de registro
│   └── layout.tsx         # Layout raíz con AuthProvider
├── components/
│   ├── auth/              # Componentes de autenticación
│   │   ├── ProtectedRoute.tsx      # Protección básica
│   │   └── RoleProtectedRoute.tsx # Protección por rol
│   ├── layout/            # Componentes de layout (Sidebar, Header)
│   └── ui/                # Componentes UI reutilizables
├── contexts/
│   └── AuthContext.tsx    # Contexto de autenticación
└── lib/
    ├── api/               # Cliente API y servicios
    │   ├── auth.ts        # Servicios de autenticación
    │   └── platform.ts    # Servicios de administración de plataforma
    └── utils/
        └── roles.ts       # Utilidades para manejo de roles
```

## 🔐 Autenticación y Roles

El proyecto incluye un sistema completo de autenticación con separación por roles:

### Roles Disponibles

1. **Administradores de Plataforma** (`platform_admin` o `super_admin`)
   - Acceso a todas las tiendas
   - Gestión de todos los usuarios
   - Dashboard de plataforma
   - Rutas: `/platform/*`

2. **Administradores de Tienda** (`admin` o `CUSTOMER`)
   - Acceso solo a su propia tienda
   - Gestión de productos, categorías y órdenes de su tienda
   - Dashboard de tienda
   - Rutas: `/*` (excepto `/platform/*`)

### Características de Autenticación

- **Login** - Inicio de sesión con email y contraseña
- **Registro** - Creación de nuevas cuentas
- **Protección de rutas** - Las rutas requieren autenticación y rol adecuado
- **Redirección automática** - Los usuarios son redirigidos según su rol después del login
- **Gestión de tokens** - Tokens JWT almacenados en localStorage
- **Verificación automática** - El token se verifica al cargar la aplicación
- **Logout** - Cierre de sesión con limpieza de datos

### Endpoints de API utilizados:

#### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario
- `GET /api/auth/verify` - Verificar token
- `GET /api/auth/profile` - Obtener perfil
- `PUT /api/auth/profile` - Actualizar perfil
- `PUT /api/auth/change-password` - Cambiar contraseña

#### Administración de Plataforma (solo para platform_admin)
- `GET /api/platform/companies` - Obtener todas las tiendas
- `GET /api/platform/companies/:id` - Obtener una tienda
- `POST /api/platform/companies` - Crear una tienda
- `PUT /api/platform/companies/:id` - Actualizar una tienda
- `DELETE /api/platform/companies/:id` - Eliminar una tienda
- `GET /api/platform/users` - Obtener todos los usuarios
- `GET /api/platform/users/:id` - Obtener un usuario
- `POST /api/platform/users` - Crear un usuario
- `PUT /api/platform/users/:id` - Actualizar un usuario
- `DELETE /api/platform/users/:id` - Eliminar un usuario

## 🎨 Características

### Para Administradores de Tienda
- ✅ **Dashboard de tienda** - Panel principal con estadísticas de la tienda
- ✅ **Gestión de productos** - Administración de productos de la tienda
- ✅ **Gestión de categorías** - Organización por categorías
- ✅ **Gestión de órdenes** - Administración de pedidos de la tienda
- ✅ **Configuración de tienda** - Ajustes de la tienda
- ✅ **Panel de configuración** - Actualización de perfil y contraseña

### Para Administradores de Plataforma
- ✅ **Dashboard de plataforma** - Vista general de todas las tiendas y usuarios
- ✅ **Gestión de tiendas** - Ver, crear, editar y eliminar tiendas
- ✅ **Gestión de usuarios** - Ver, crear, editar y eliminar usuarios de todas las tiendas
- ✅ **Panel de configuración** - Actualización de perfil y contraseña

### Características Generales
- ✅ **Autenticación completa** - Login, registro y gestión de sesión
- ✅ **Separación por roles** - Vistas y permisos según el rol del usuario
- ✅ **Protección de rutas** - Rutas protegidas con autenticación y verificación de roles
- ✅ **Redirección automática** - Los usuarios son redirigidos según su rol
- ✅ **Diseño responsive** - Adaptable a diferentes dispositivos
- ✅ **Navegación dinámica** - Menú lateral que cambia según el rol
- ✅ **Cliente API configurado** - Interceptores para tokens y errores

## 🔧 Configuración de la API

El cliente API está configurado en `lib/api/client.ts` y utiliza:

- **Interceptores de request**: Agregan automáticamente el token JWT a las peticiones
- **Interceptores de response**: Manejan errores 401 (no autorizado) y redirigen al login
- **Base URL configurable**: Se puede cambiar mediante la variable de entorno `NEXT_PUBLIC_API_URL`

## 📝 Próximos Pasos

- [ ] Integrar endpoints de productos, categorías y órdenes
- [ ] Formularios de creación/edición de productos
- [ ] Paginación y filtros
- [ ] Subida de imágenes
- [ ] Búsqueda avanzada
- [ ] Reportes y analytics
- [ ] Notificaciones en tiempo real

## 🤝 Contribuir

Este es un proyecto en desarrollo. Las contribuciones son bienvenidas.

## 📄 Licencia

Este proyecto es privado.


