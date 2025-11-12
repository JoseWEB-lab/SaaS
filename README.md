# VideoAI Pro - Generador de Videos con IA

Una aplicación web completa y gratuita para generación de videos utilizando los modelos más avanzados de inteligencia artificial.

## Características Principales

### 🎬 Generación de Videos
- **Múltiples Modelos de IA**: Sora (OpenAI), Runway ML, Pika Labs, Stable Video Diffusion, Kaiber, Genmo
- **Estilos Diversos**: Realista, Animado, Cinematográfico, Artístico, Abstracto, Vintage
- **Opciones Personalizables**: Duración (5s a 60s), calidad, resolución (480p a 4K), FPS (24, 30, 60)
- **Generación en Tiempo Real**: Procesamiento asíncrono con seguimiento de progreso

### 🎨 Plantillas y Estilos
- **Biblioteca de Plantillas**: Más de 20 plantillas predefinidas organizadas por categorías
- **Categorías Disponibles**:
  - Ciudad Futurista (Cyberpunk)
  - Naturaleza (Paisajes, Cascadas)
  - Espacio (Naves, Nebulosas)
  - Fantasía (Dragones, Mundos Mágicos)
  - Tecnología (Interfaces, Robots)
  - Romance (Atardeceres, Escenas Suaves)

### 📊 Gestión Avanzada
- **Sistema de Colas**: Generación múltiple con gestión automática de colas
- **Biblioteca Personal**: Almacenamiento y organización de videos generados
- **Proyectos Organizados**: Creación y gestión de proyectos por temas
- **Estadísticas**: Análisis de uso, modelos favoritos, estadísticas de generación

### 🎯 Funcionalidades Extras
- **Modo Oscuro/Claro**: Tema personalizable con transiciones suaves
- **Exportación Múltiple**: Formatos MP4, WebM, MOV, AVI
- **Compartir en Redes**: Integración con YouTube, Twitter, Facebook, Instagram, TikTok
- **Editor Integrado**: Herramientas básicas de edición y post-procesamiento
- **Efectos Visuales**: Partículas animadas, transiciones fluidas, efectos de hover

## Tecnología Utilizada

### Frontend
- **HTML5**: Estructura semántica y accesible
- **CSS3**: Animaciones, transiciones, efectos visuales
- **Tailwind CSS**: Framework de utilidades para diseño responsivo
- **JavaScript ES6+**: Funcionalidades modernas y código limpio

### Librerías de Animación
- **Anime.js**: Animaciones fluidas y complejas
- **Typed.js**: Efectos de escritura para títulos
- **Font Awesome**: Iconografía profesional
- **Google Fonts (Inter)**: Tipografía moderna y legible

### Características Técnicas
- **LocalStorage**: Almacenamiento persistente de datos
- **Web APIs**: Integración con navegador para funcionalidades avanzadas
- **Responsive Design**: Adaptación a todos los dispositivos
- **PWA Ready**: Preparado para convertir en aplicación web progresiva

## Estructura del Proyecto

```
/
├── index.html          # Archivo principal de la aplicación
├── effects.js          # Sistema de efectos visuales y animaciones
├── features.js         # Funcionalidades avanzadas y sistemas
├── resources/          # Recursos multimedia (imágenes, videos)
│   ├── backgrounds/    # Fondos y texturas
│   ├── icons/          # Iconos personalizados
│   └── templates/      # Previews de plantillas
└── README.md           # Documentación del proyecto
```

## Instalación y Uso

### Opción 1: Uso Directo
1. Descarga todos los archivos del proyecto
2. Abre `index.html` en tu navegador
3. ¡Comienza a generar videos inmediatamente!

### Opción 2: Servidor Local
1. Clona o descarga el proyecto
2. Inicia un servidor local:
   ```bash
   python -m http.server 8000
   ```
3. Abre `http://localhost:8000` en tu navegador

## Cómo Usar la Aplicación

### Generar un Video
1. **Selecciona la Sección "Generar Video"**
2. **Escribe tu Descripción**: Describe el video que deseas crear
3. **Elige el Modelo de IA**: Sora, Runway, Pika, Stable Video, etc.
4. **Configura Opciones**: Duración, estilo, calidad, resolución
5. **Haz clic en "Generar Video"**
6. **Sigue el Progreso**: Monitorea la generación en tiempo real

### Usar Plantillas
1. **Navega a "Plantillas"**
2. **Explora las Categorías**: Futurista, Naturaleza, Espacio, etc.
3. **Selecciona una Plantilla**: Haz clic en "Usar Plantilla"
4. **Personaliza**: Modifica la descripción y ajustes
5. **Genera el Video**: Usa la configuración predefinida

### Gestionar Proyectos
1. **Crea Nuevos Proyectos**: Organiza tus videos por temas
2. **Añade Videos a Proyectos**: Clasifica tus creaciones
3. **Visualiza Estadísticas**: Analiza tu uso y preferencias
4. **Exporta y Comparte**: Descarga o comparte en redes sociales

## Modelos de IA Disponibles

| Modelo | Descripción | Duración Máxima | Características |
|--------|-------------|-----------------|-----------------|
| **Sora** | OpenAI - Alta calidad | 60s | Comprensión avanzada del lenguaje |
| **Runway ML** | Profesional - Efectos especiales | 18s | Herramientas de edición integradas |
| **Pika Labs** | Rápido - Estilos personalizables | 15s | Gran variedad de efectos |
| **Stable Video** | Código abierto - Estable | 25s | Generación consistente |
| **Kaiber** | Musical - Sincronización | 30s | Especializado en videos musicales |
| **Genmo** | Creativo - Interactivo | 20s | Narrativa dinámica |

## Estilos de Video

- **Realista**: Fotografía hiperrealista y texturas naturales
- **Animado**: Estilo cartoon y animación tradicional
- **Cinematográfico**: Aspecto de película con profundidad de campo
- **Artístico**: Estilos pictóricos y expresionistas
- **Abstracto**: Formas geométricas y patrones visuales
- **Vintage**: Filtros retro y aspecto analógico

## Configuración de Calidad

| Calidad | Resolución | FPS | Uso Recomendado |
|---------|------------|-----|-----------------|
| **Baja** | 480p | 24 | Pruebas rápidas |
| **Media** | 720p | 30 | Uso general |
| **Alta** | 1080p | 60 | Producción profesional |
| **Ultra** | 4K | 60 | Cine y broadcast |

## Atajos de Teclado

- `Ctrl/Cmd + N`: Nueva generación
- `Ctrl/Cmd + S`: Guardar proyecto
- `Ctrl/Cmd + O`: Abrir biblioteca
- `Ctrl/Cmd + Q`: Ver cola de generación
- `Ctrl/Cmd + T`: Cambiar tema
- `Esc`: Cerrar modales

## Solución de Problemas

### Problemas Comunes

**El video no se genera:**
- Verifica que la descripción no esté vacía
- Comprueba la conexión a internet
- Intenta con un modelo diferente

**La aplicación no responde:**
- Recarga la página (F5)
- Limpia el caché del navegador
- Verifica la compatibilidad del navegador

**Los videos no se guardan:**
- Verifica el espacio de almacenamiento
- Comprueba los permisos del navegador
- Intenta en modo incógnito

### Navegadores Compatibles

- **Chrome**: 90+ (Recomendado)
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## Características Futuras

### Próximas Actualizaciones
- [ ] Integración con modelos de audio
- [ ] Editor de video avanzado
- [ ] Colaboración en tiempo real
- [ ] API para desarrolladores
- [ ] Versión móvil nativa
- [ ] Realidad aumentada

### Mejoras Planificadas
- Optimización de rendimiento
- Más modelos de IA
- Plantillas adicionales
- Efectos especiales
- Integración con servicios cloud

## Contribuciones

Este proyecto es de código abierto y acepta contribuciones:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## Agradecimientos

- OpenAI por Sora
- Runway ML por sus herramientas
- Pika Labs por su innovación
- Stability AI por Stable Video Diffusion
- Kaiber por su enfoque musical
- Genmo por su creatividad

## Contacto

Para preguntas, sugerencias o reportes de problemas:
- Email: support@videoai.pro
- GitHub: [github.com/videoai-pro](https://github.com/videoai-pro)
- Twitter: [@VideoAIPro](https://twitter.com/VideoAIPro)

---

**VideoAI Pro** - Democratizando la creación de videos con inteligencia artificial. 🎬✨