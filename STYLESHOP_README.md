# StyleShop - Tienda de Ropa Online

Una aplicación frontend moderna de comercio electrónico desarrollada con Angular 19, diseñada para una tienda de ropa con funcionalidades completas de catálogo y carrito de compras.

## 🚀 Características

### Funcionalidades Principales
- **Catálogo de Productos**: 12 productos organizados en 3 categorías (Hombre, Mujer, Accesorios)
- **Búsqueda y Filtrado**: Búsqueda por texto y filtrado por categorías
- **Detalle de Producto**: Vista detallada con selección de tallas, colores y cantidad
- **Carrito de Compras**: 
  - Agregar/eliminar productos
  - Actualizar cantidades
  - Persistencia en localStorage
  - Cálculo automático de totales
- **Proceso de Checkout**: Formulario de información de envío con validación
- **Diseño Responsive**: Optimizado para móvil, tablet y desktop

### Tecnologías Utilizadas
- **Angular 19**: Framework principal con standalone components
- **TypeScript**: Tipado estático y mejor experiencia de desarrollo
- **RxJS**: Gestión de estado reactivo
- **CSS3**: Estilos personalizados con diseño moderno
- **Google Fonts (Inter)**: Tipografía elegante

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── header.component.ts          # Navegación principal
│   │   ├── home.component.ts            # Página de inicio
│   │   ├── product-list.component.ts    # Lista de productos
│   │   ├── product-detail.component.ts  # Detalle del producto
│   │   ├── cart.component.ts            # Carrito de compras
│   │   └── checkout.component.ts        # Proceso de pago
│   ├── services/
│   │   ├── product.service.ts           # Gestión de productos
│   │   └── cart.service.ts              # Gestión del carrito
│   ├── models/
│   │   └── product.model.ts             # Interfaces y tipos
│   ├── app.component.ts                 # Componente raíz
│   ├── app.routes.ts                    # Configuración de rutas
│   └── app.config.ts                    # Configuración de la app
├── styles.css                           # Estilos globales
└── index.html                           # HTML principal
```

## 🎨 Diseño y UX

### Paleta de Colores
- **Principal**: #667eea (Púrpura moderno)
- **Secundario**: #27ae60 (Verde para precios)
- **Texto**: #2c3e50 (Gris oscuro)
- **Fondo**: #f8f9fa (Gris claro)

### Características de Diseño
- Interfaz limpia y moderna
- Animaciones suaves en hover y transiciones
- Cards con sombras y efectos de elevación
- Diseño mobile-first
- Tipografía Inter para mejor legibilidad

## 🛠️ Comandos Disponibles

### Desarrollo
```bash
npm install          # Instalar dependencias
npm start           # Iniciar servidor de desarrollo (http://localhost:4200)
npm run build       # Compilar para producción
npm test            # Ejecutar tests
```

## 📱 Rutas de la Aplicación

- `/` - Página de inicio con productos destacados
- `/products` - Lista completa de productos
- `/products/:id` - Detalle de un producto específico
- `/cart` - Carrito de compras
- `/checkout` - Proceso de finalización de compra

## 🔧 Servicios

### ProductService
Gestiona el catálogo de productos con las siguientes funcionalidades:
- Obtener todos los productos
- Buscar productos por ID
- Filtrar por categoría
- Búsqueda por texto
- Obtener productos destacados

### CartService
Gestiona el carrito de compras con:
- Agregar productos al carrito
- Actualizar cantidades
- Eliminar productos
- Calcular totales
- Persistencia en localStorage
- Estado reactivo con RxJS

## 💾 Datos Mock

La aplicación incluye 12 productos de ejemplo:
- **Hombre**: Camisetas, jeans, chaquetas, sudaderas
- **Mujer**: Vestidos, blusas, pantalones, abrigos
- **Accesorios**: Bolsos, gafas de sol, cinturones, bufandas

Cada producto incluye:
- Nombre y descripción
- Precio
- Imagen placeholder (SVG)
- Tallas disponibles
- Colores disponibles
- Stock
- Categoría

## 🎯 Características Técnicas

### Componentes Standalone
Todos los componentes utilizan la nueva arquitectura standalone de Angular 19, eliminando la necesidad de módulos NgModule.

### Gestión de Estado
- RxJS Observables para estado reactivo
- BehaviorSubjects para compartir datos entre componentes
- LocalStorage para persistencia del carrito

### Validación de Formularios
- Validación nativa de Angular Forms
- Campos requeridos en checkout
- Validación de email y teléfono

### Responsive Design
- CSS Grid y Flexbox
- Media queries para diferentes tamaños de pantalla
- Diseño adaptativo para móvil, tablet y desktop

## 🚀 Próximas Mejoras Sugeridas

1. **Backend Integration**: Conectar con una API real
2. **Autenticación**: Sistema de login y registro de usuarios
3. **Wishlist**: Lista de deseos para productos favoritos
4. **Reviews**: Sistema de reseñas y calificaciones
5. **Pasarela de Pago**: Integración con Stripe o PayPal
6. **Historial de Pedidos**: Seguimiento de compras anteriores
7. **Filtros Avanzados**: Por precio, talla, color, etc.
8. **Comparador**: Comparar múltiples productos
9. **Notificaciones**: Alertas de stock y ofertas
10. **Multi-idioma**: Soporte para varios idiomas

## 📄 Licencia

Este proyecto es un ejemplo educativo y puede ser utilizado libremente.

## 👨‍💻 Desarrollo

Desarrollado con Angular 19 y TypeScript, siguiendo las mejores prácticas de desarrollo frontend moderno.
