# Joyería Rous - Plata 925 y 950

Sitio web moderno y responsive para una joyería especializada en plata 925 y 950. Incluye catálogo en línea, carrito de compras, sistema de pedidos y panel de administración.

## 🌟 Características

- **Sitio Responsive**: Adaptado para celular, tablet y desktop
- **Identidad Visual**: Paleta de colores en dorados y platas con tipografías elegantes
- **Catálogo Dinámico**: Grid de productos con filtros por categoría, material y precio
- **Sistema de Carrito**: Carrito persistente con cálculo automático de totales
- **Checkout Seguro**: Formulario de compra con múltiples métodos de pago
- **Panel Admin**: Gestión de productos, inventario y pedidos
- **Datos en Tiempo Real**: Servicios con RxJS para sincronización en vivo

## 🚀 Tecnologías

- **Angular 19.2** - Framework principal
- **TypeScript 5.7** - Lenguaje tipado
- **Tailwind CSS 4** - Estilos responsive
- **RxJS 7.8** - Programación reactiva
- **Angular Router** - Navegación SPA

## 📋 Requisitos

- Node.js 18+ 
- npm 9+
- Angular CLI 19+

## 🔧 Instalación

```bash
# Clonar o descargar el proyecto
cd joyeria-rous

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm start

# El sitio estará disponible en http://localhost:4200
```

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── models/               # Interfaces de datos
│   │   └── product.model.ts
│   ├── services/             # Lógica de negocio
│   │   ├── product.service.ts
│   │   ├── cart.service.ts
│   │   └── order.service.ts
│   ├── pages/                # Componentes principales
│   │   ├── home/
│   │   ├── catalog/
│   │   ├── product-detail/
│   │   ├── cart/
│   │   ├── checkout/
│   │   └── admin/
│   ├── navbar/               # Navegación principal
│   ├── app.routes.ts         # Rutas de la aplicación
│   ├── app.config.ts         # Configuración
│   └── app.component.ts      # Componente raíz
├── styles.css                # Estilos globales
├── main.ts                   # Entry point
├── index.html                # Template HTML
├── tailwind.config.js        # Configuración Tailwind
└── postcss.config.js         # Configuración PostCSS
```

## 🎨 Paleta de Colores

### Colores Corporativos

- **Oro 925**: `#e8a014` - Color principal
- **Plata 950**: `#7a7a7a` - Color secundario
- **Negro Joyería**: `#1a1410` - Fondo oscuro
- **Rojo Vino**: `#c41e3a` - Acentos/Detalles

### Tipografía

- **Serif**: Playfair Display (títulos)
- **Sans**: Inter (contenido)

## 📖 Rutas de la Aplicación

| Ruta | Descripción |
|------|-------------|
| `/` | Página de inicio con colecciones destacadas |
| `/catalog` | Catálogo completo con filtros |
| `/product/:id` | Detalle del producto |
| `/cart` | Carrito de compras |
| `/checkout` | Formulario de compra |
| `/admin` | Panel de administración |

## 🛒 Flujo de Compra

1. **Exploración**: Usuario navega por home o catálogo
2. **Filtrado**: Aplica filtros por categoría, material, precio
3. **Selección**: Visualiza detalles del producto
4. **Carrito**: Agrega productos al carrito
5. **Checkout**: Completa formulario con datos y dirección
6. **Pago**: Selecciona método de pago (Webpay, Transferencia, Efectivo)
7. **Confirmación**: Recibe número de pedido y confirmación por email

## 🔐 Panel Administrativo

Accede a `/admin` para:

- **Gestionar Productos**: Crear, editar, eliminar productos
- **Controlar Inventario**: Ver y actualizar stock
- **Gestionar Pedidos**: Cambiar estado de órdenes (Pendiente → Enviado → Entregado)

## 📦 Datos de Ejemplo

El proyecto incluye 8 productos de ejemplo en el catálogo:

- Anillos (Clásico 925, Compromiso 950)
- Collares (Statement 950, Cadena Fina 925)
- Pulseras (Minimalista 925, Gruesa 950)
- Aretes (Luminosos 925)
- Conjuntos (Premium 950)

## 🧪 Build y Testing

```bash
# Build para producción
npm run build

# Watch mode (reconstruir al cambiar archivos)
npm run watch

# Ejecutar pruebas unitarias
npm run test

# Ver cobertura de tests
ng test --code-coverage
```

## 📝 Variables de Entorno

No se requieren variables de entorno para ejecución local. Para producción:

- Agregar URL de API para pagos (Webpay)
- Configurar servidor de autenticación
- Conectar base de datos real

## 🚀 Deployment

Para desplegar a producción:

```bash
# Generar build optimizado
ng build --configuration production

# Los archivos estarán en dist/joyeria-rous/
# Subir a hosting (Vercel, Netlify, Azure, etc.)
```

## 🐛 Troubleshooting

### Problema: "Cannot find module"
**Solución**: Ejecutar `npm ci` nuevamente

### Problema: Tailwind no carga estilos
**Solución**: Verificar que `src/styles.css` tiene `@import "tailwindcss";`

### Problema: Puerto 4200 en uso
**Solución**: `ng serve --port 4300`

## 📞 Contacto

- **Email**: info&#64;joyeriarous.cl
- **Teléfono**: +56 9 XXXX XXXX
- **Ubicación**: Santiago, Chile

## 📄 Licencia

Proyecto privado - Todos los derechos reservados Joyería Rous 2025

---

**Versión**: 0.0.1  
**Última actualización**: 10 de noviembre de 2025

