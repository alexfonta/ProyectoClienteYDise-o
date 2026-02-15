# Widget de Usabilidad - Guía de Uso

## Descripción General
He creado un widget completo de usabilidad que proporciona múltiples opciones para mejorar la accesibilidad y experiencia del usuario. El widget está posicionado en la esquina inferior izquierda de la pantalla y está disponible en todas las páginas de la aplicación.

## Características

### 1. **📝 Texto**
El widget permite ajustar la presentación del texto:
- **Tamaño de texto**: 
  - `A-` (Pequeño): Reduce el tamaño de fuente a 14px
  - `A` (Normal): Tamaño estándar de 16px
  - `A+` (Grande): Aumenta a 18px
  
- **Alineación de texto**: 
  - `≡→` (Izquierda): Alinea todo el texto a la izquierda
  - `≡` (Centro): Centra el texto
  - `←≡` (Derecha): Alinea a la derecha
  - `≡≡` (Justificado): Justifica el texto

### 2. **🎨 Visual**
Opciones para mejorar la visualización:
- **Contraste alto**: Convierte el fondo a negro y el texto a blanco, mejorando el contraste para personas con baja visión
- **Ocultar imágenes**: Desactiva la visualización de todas las imágenes para acelerar la carga o por preferencia

### 3. **🧭 Orientación**
Funcionalidades de navegación:
- **Resaltar enlaces**: Marca todos los enlaces con un borde rojo y fondo amarillo para identificarlos fácilmente
- **Mostrar estructura**: Añade indicadores visuales en los títulos de la página para ayudar en la navegación jerárquica

## Características Técnicas

### Persistencia
Todas las preferencias se guardan automáticamente en el `localStorage` del navegador, por lo que se mantienen incluso después de cerrar y reabrir la aplicación.

### Responsividad
El widget se adapta automáticamente a diferentes tamaños de pantalla manteniendo su funcionalidad en dispositivos móviles.

### Accesibilidad
- Todos los botones tienen títulos descriptivos (`title` attribute)
- Los indicadores visuales muestran el estado actual de cada opción
- Compatible con navegación por teclado

## Archivos Creados

```
src/app/
├── usability-widget/
│   ├── usability-widget.component.ts      # Lógica del widget
│   ├── usability-widget.component.html    # Plantilla HTML
│   └── usability-widget.component.css     # Estilos del widget
├── services/
│   └── usability.service.ts               # Servicio de gestión de preferencias
```

## Integración

El widget está integrado globalmente en el componente raíz (`app.ts` y `app.html`), lo que significa que estará disponible en todas las páginas de la aplicación sin necesidad de configuración adicional.

## Uso del Servicio

Si necesitas acceder a las preferencias de usabilidad desde otros componentes, puedes inyectar `UsabilityService`:

```typescript
import { UsabilityService } from './services/usability.service';

constructor(private usabilityService: UsabilityService) {}

// Obtener configuración actual
const settings = this.usabilityService.getSettings();

// Cambiar tamaño de texto
this.usabilityService.updateTextSize('large');

// Cambiar alineación
this.usabilityService.updateTextAlign('center');

// Alternar opciones
this.usabilityService.toggleHighContrast();
this.usabilityService.toggleHideImages();
this.usabilityService.toggleHighlightLinks();
this.usabilityService.toggleShowPageStructure();
```

## Personalización

Puedes personalizar los estilos del widget editando `usability-widget.component.css` con los siguientes colores principales:
- Color primario: `#667eea`
- Color secundario: `#764ba2`
- Color de contraste: Negro/Blanco

## Notas de Implementación

- El widget utiliza Angular Signals para la reactividad
- Se aplican estilos CSS mediante manipulación directa del DOM para máxima compatibilidad
- Las transiciones suaves mejoran la experiencia visual
- El widget se posiciona usando `position: fixed` para estar siempre visible
