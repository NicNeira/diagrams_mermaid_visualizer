# Plan de Trabajo - Visualizador de Diagramas Mermaid

## 📋 Resumen del Proyecto

Aplicación web para visualizar y gestionar diagramas en formato Mermaid con interfaz moderna, tema oscuro y persistencia local.

## 🎯 Objetivos

- Crear un visualizador interactivo de diagramas Mermaid
- Implementar interfaz con TypeScript y tema oscuro
- Diseño visual atractivo y estético
- Persistencia de diagramas en localStorage del navegador

## 🛠️ Stack Tecnológico

### Frontend
- **Framework**: React + TypeScript
- **Build Tool**: Vite (rápido y moderno)
- **Librería Mermaid**: mermaid.js (última versión)
- **UI Components**: shadcn/ui (componentes con Radix UI)
- **Estilos**: Tailwind CSS + CSS Variables
- **Tema**: Dark theme con shadcn/ui
- **Almacenamiento**: localStorage API

### Dependencias Principales
```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "mermaid": "^10.x",
  "typescript": "^5.x",
  "tailwindcss": "^3.x",
  "class-variance-authority": "^0.7.x",
  "clsx": "^2.x",
  "tailwind-merge": "^2.x",
  "@radix-ui/react-*": "latest"
}
```

### Componentes shadcn/ui a utilizar
- Button
- Card
- Dialog (para confirmaciones)
- Input
- Textarea
- ScrollArea
- Separator
- Toast (notificaciones)
- DropdownMenu
- Tabs
- ResizablePanel (para split view)
- AlertDialog (confirmación de borrado)

## 📁 Estructura del Proyecto

```
diagrams_mermaid_visualizer/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── scroll-area.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── toaster.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── resizable.tsx
│   │   │   └── alert-dialog.tsx
│   │   ├── Editor/
│   │   │   └── Editor.tsx
│   │   ├── Preview/
│   │   │   └── Preview.tsx
│   │   ├── DiagramsList/
│   │   │   └── DiagramsList.tsx
│   │   ├── Header/
│   │   │   └── Header.tsx
│   │   └── Layout/
│   │       └── Layout.tsx
│   ├── services/
│   │   └── storageService.ts
│   ├── types/
│   │   └── diagram.types.ts
│   ├── hooks/
│   │   ├── useDiagrams.ts
│   │   └── use-toast.ts
│   ├── lib/
│   │   └── utils.ts        # cn() helper para tailwind
│   ├── styles/
│   │   └── globals.css     # Tailwind directives + variables
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
├── components.json         # shadcn/ui config
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── vite.config.ts
└── README.md
```

## 📝 Fases de Desarrollo

### Fase 1: Configuración Inicial (1-2 horas)
- [x] Inicializar proyecto con Vite + React + TypeScript
- [x] Instalar y configurar Tailwind CSS
- [x] Inicializar shadcn/ui con `npx shadcn-ui@latest init`
- [x] Configurar tema oscuro en tailwind.config.ts
- [x] Instalar dependencias (mermaid, tipos)
- [x] Configurar estructura de carpetas
- [x] Configurar tsconfig.json con path aliases (@/*)
- [x] Configurar CSS variables para tema oscuro en globals.css

### Fase 2: Sistema de Persistencia (1 hora)
- [x] Crear tipos TypeScript para diagramas
  ```typescript
  interface Diagram {
    id: string;
    title: string;
    content: string;
    createdAt: number;
    updatedAt: number;
  }
  ```
- [x] Implementar servicio de localStorage (storageService.ts)
  - Métodos: save, load, delete, getAll
  - Manejo de errores
  - Serialización/deserialización

### Fase 3: Componentes Core (3-4 horas)

#### Editor de Código
<!-- TODO: Continuar desde aqui ya que al parecer hay problemas con shadcn y la vpn -->
- [ ] Componente Editor con textarea
- [ ] Syntax highlighting básico (opcional)
- [ ] Auto-resize del textarea
- [ ] Validación en tiempo real

#### Preview del Diagrama
- [ ] Integración de mermaid.js
- [ ] Renderizado reactivo
- [ ] Manejo de errores de sintaxis
- [ ] Controles de zoom/pan (opcional)

#### Lista de Diagramas
- [ ] Grid/lista de diagramas guardados
- [ ] Miniaturas o previews pequeños
- [ ] Acciones: ver, editar, eliminar
- [ ] Búsqueda/filtrado (opcional)

### Fase 4: Layout y Diseño (2-3 horas)
- [ ] Agregar componentes shadcn/ui necesarios:
  ```bash
  npx shadcn-ui@latest add button card dialog input textarea 
  npx shadcn-ui@latest add scroll-area separator toast tabs
  npx shadcn-ui@latest add dropdown-menu alert-dialog resizable
  ```
- [ ] Layout responsivo con ResizablePanel (split view: editor | preview)
- [ ] Header con Card y Button components
- [ ] Configurar tema oscuro en shadcn/ui
  - Usar CSS variables de shadcn
  - Personalizar colores en tailwind.config.ts
  - Aplicar clase 'dark' al html
- [ ] Aprovechar animaciones de shadcn/ui
- [ ] Personalizar componentes según necesidades

### Fase 5: Funcionalidades Avanzadas (2-3 horas)
- [ ] Crear nuevo diagrama
- [ ] Guardar diagrama actual
- [ ] Cargar diagrama existente
- [ ] Eliminar diagrama con confirmación
- [ ] Exportar diagrama (PNG/SVG)
- [ ] Copiar código al portapapeles
- [ ] Plantillas de ejemplo predefinidas

### Fase 6: Pulido y Testing (1-2 horas)
- [ ] Validación de errores de usuario
- [ ] Mensajes de feedback (toast/notifications)
- [ ] Optimización de rendimiento
- [ ] Testing manual de flujos
- [ ] Ajustes de UX/UI
- [ ] Documentación en README

## 🎨 Diseño Visual - Especificaciones

### Paleta de Colores (Dark Theme con shadcn/ui)

Personalización en `globals.css`:
```css
@layer base {
  :root {
    --background: 0 0% 10%;           /* #1a1a1a */
    --foreground: 0 0% 89%;           /* #e4e4e4 */
    --card: 0 0% 15%;                 /* #252525 */
    --card-foreground: 0 0% 89%;
    --popover: 0 0% 10%;
    --popover-foreground: 0 0% 89%;
    --primary: 239 84% 67%;           /* #6366f1 Indigo */
    --primary-foreground: 0 0% 100%;
    --secondary: 258 90% 66%;         /* #8b5cf6 Purple */
    --secondary-foreground: 0 0% 100%;
    --muted: 0 0% 18%;                /* #2d2d2d */
    --muted-foreground: 0 0% 63%;     /* #a0a0a0 */
    --accent: 239 84% 67%;
    --accent-foreground: 0 0% 100%;
    --destructive: 0 84% 60%;         /* #ef4444 */
    --destructive-foreground: 0 0% 100%;
    --border: 0 0% 23%;               /* #3a3a3a */
    --input: 0 0% 23%;
    --ring: 239 84% 67%;
    --radius: 0.5rem;
  }
  
  .dark {
    /* Ya configurado por defecto */
  }
}
```

### Tipografía
- **Código**: 'Fira Code', 'JetBrains Mono', monospace
- **UI**: 'Inter', 'Geist Sans', sans-serif (por defecto en shadcn)

### Componentes UI (shadcn/ui)
- Bordes redondeados: var(--radius) personalizable
- Sombras y elevación incluidas en componentes
- Transiciones suaves predefinidas
- Estados hover/focus/active optimizados
- Espaciado: sistema de Tailwind (4px base)

## 🔧 Configuración de Mermaid

```typescript
mermaid.initialize({
  startOnLoad: true,
  theme: 'dark',
  themeVariables: {
    darkMode: true,
    background: '#1a1a1a',
    primaryColor: '#6366f1',
    primaryTextColor: '#e4e4e4',
    primaryBorderColor: '#3a3a3a',
    lineColor: '#a0a0a0',
    secondaryColor: '#8b5cf6',
    tertiaryColor: '#2d2d2d'
  }
});
```

## 📦 Características Principales

1. **Editor Split View**
   - Panel izquierdo: Editor de código Mermaid
   - Panel derecho: Preview en tiempo real
   - Redimensionable

2. **Gestión de Diagramas**
   - Lista lateral o modal con diagramas guardados
   - Metadata: título, fecha de creación/modificación
   - Operaciones CRUD completas

3. **Persistencia**
   - Auto-guardado opcional
   - Guardado manual con nombre
   - Recuperación automática de último diagrama

4. **Exportación**
   - Descargar como PNG
   - Descargar como SVG
   - Copiar código fuente

5. **Experiencia de Usuario**
   - Atajos de teclado (Ctrl+S para guardar)
   - Validación y mensajes de error claros
   - Plantillas de ejemplo para comenzar
   - Responsive design

## 📊 Ejemplos de Diagramas Predefinidos

Incluir plantillas para:
- Flowchart (diagrama de flujo)
- Sequence diagram (diagrama de secuencia)
- Class diagram (diagrama de clases)
- State diagram (diagrama de estados)
- Gantt chart
- Pie chart
- Git graph

## 🚀 Comandos de Desarrollo

```bash
# Instalación inicial
npm create vite@latest . -- --template react-ts
npm install

# Configurar Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Inicializar shadcn/ui (seleccionar: New York, Slate, CSS variables)
npx shadcn-ui@latest init

# Instalar Mermaid
npm install mermaid

# Agregar todos los componentes shadcn necesarios
npx shadcn-ui@latest add button card dialog input textarea scroll-area separator toast tabs dropdown-menu alert-dialog resizable

# Desarrollo
npm run dev

# Build producción
npm run build

# Preview build
npm run preview
```

## 📈 Mejoras Futuras (Opcional)

- [ ] Modo colaborativo (compartir vía URL)
- [ ] Temas personalizables
- [ ] Integración con GitHub/Gist
- [ ] Historial de versiones
- [ ] Importar/exportar colección completa
- [ ] PWA para uso offline
- [ ] Sincronización con la nube

## ✅ Criterios de Éxito

- ✓ Aplicación funcional con TypeScript
- ✓ Tema oscuro consistente y atractivo
- ✓ Renderizado correcto de diagramas Mermaid
- ✓ Persistencia confiable en localStorage
- ✓ Interfaz intuitiva y responsiva
- ✓ Sin errores en consola
- ✓ Código limpio y bien estructurado

## ⏱️ Estimación Total

**12-15 horas** de desarrollo activo

---

**Fecha de creación**: 13/11/2025
**Estado**: Pendiente de inicio
