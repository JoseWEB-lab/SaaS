// Configuración global de VideoAI Pro

const CONFIG = {
    // Configuración de la aplicación
    app: {
        name: 'VideoAI Pro',
        version: '2.1.0',
        author: 'VideoAI Team',
        description: 'Generador de videos con IA avanzada',
        defaultTheme: 'dark',
        supportedThemes: ['dark', 'light']
    },
    
    // Configuración de modelos de IA
    models: {
        available: [
            {
                id: 'sora',
                name: 'Sora',
                provider: 'OpenAI',
                maxDuration: 60,
                description: 'Modelo avanzado de generación de videos de alta calidad',
                features: ['high-quality', 'text-understanding', 'cinematic'],
                color: '#10B981',
                status: 'active'
            },
            {
                id: 'runway',
                name: 'Runway ML',
                provider: 'Runway',
                maxDuration: 18,
                description: 'Herramienta profesional para generación y edición de videos',
                features: ['professional', 'special-effects', 'editing-tools'],
                color: '#3B82F6',
                status: 'active'
            },
            {
                id: 'pika',
                name: 'Pika Labs',
                provider: 'Pika',
                maxDuration: 15,
                description: 'Generación rápida de videos con estilos personalizables',
                features: ['fast-generation', 'customizable-styles', 'variety-effects'],
                color: '#F59E0B',
                status: 'active'
            },
            {
                id: 'stable-video',
                name: 'Stable Video',
                provider: 'Stability AI',
                maxDuration: 25,
                description: 'Modelo de código abierto para generación de videos estable',
                features: ['open-source', 'stable', 'consistent'],
                color: '#8B5CF6',
                status: 'active'
            },
            {
                id: 'kaiber',
                name: 'Kaiber',
                provider: 'Kaiber AI',
                maxDuration: 30,
                description: 'Especializado en videos musicales y contenido artístico',
                features: ['music-videos', 'artistic', 'audio-sync'],
                color: '#EF4444',
                status: 'active'
            },
            {
                id: 'genmo',
                name: 'Genmo',
                provider: 'Genmo AI',
                maxDuration: 20,
                description: 'Generación creativa de videos con interactividad',
                features: ['creative', 'interactive', 'dynamic-narrative'],
                color: '#06B6D4',
                status: 'coming-soon'
            }
        ],
        default: 'sora'
    },
    
    // Configuración de estilos
    styles: {
        available: [
            {
                id: 'realistic',
                name: 'Realista',
                description: 'Fotografía hiperrealista y texturas naturales',
                icon: 'fa-camera',
                category: 'photography'
            },
            {
                id: 'animated',
                name: 'Animado',
                description: 'Estilo cartoon y animación tradicional',
                icon: 'fa-film',
                category: 'animation'
            },
            {
                id: 'cinematic',
                name: 'Cinematográfico',
                description: 'Aspecto de película con profundidad de campo',
                icon: 'fa-video',
                category: 'film'
            },
            {
                id: 'artistic',
                name: 'Artístico',
                description: 'Estilos pictóricos y expresionistas',
                icon: 'fa-palette',
                category: 'art'
            },
            {
                id: 'abstract',
                name: 'Abstracto',
                description: 'Formas geométricas y patrones visuales',
                icon: 'fa-shapes',
                category: 'abstract'
            },
            {
                id: 'vintage',
                name: 'Vintage',
                description: 'Filtros retro y aspecto analógico',
                icon: 'fa-clock',
                category: 'retro'
            }
        ],
        default: 'cinematic'
    },
    
    // Configuración de duración
    duration: {
        options: [
            { value: 5, label: '5 segundos', description: 'Clips cortos y rápidos' },
            { value: 10, label: '10 segundos', description: 'Stories y reels' },
            { value: 15, label: '15 segundos', description: 'Contenido social' },
            { value: 30, label: '30 segundos', description: 'Anuncios y promociones' },
            { value: 60, label: '1 minuto', description: 'Contenido extenso' }
        ],
        default: 15
    },
    
    // Configuración de calidad
    quality: {
        options: [
            { value: 1, label: 'Baja', description: 'Rápida generación, calidad básica' },
            { value: 2, label: 'Media-Baja', description: 'Balance velocidad-calidad' },
            { value: 3, label: 'Media', description: 'Recomendado para uso general' },
            { value: 4, label: 'Media-Alta', description: 'Buena calidad, tiempo moderado' },
            { value: 5, label: 'Alta', description: 'Máxima calidad, tiempo extendido' }
        ],
        default: 3
    },
    
    // Configuración de resolución
    resolution: {
        options: [
            { value: '480p', label: '480p', description: 'SD - Standard Definition', width: 854, height: 480 },
            { value: '720p', label: '720p', description: 'HD - High Definition', width: 1280, height: 720 },
            { value: '1080p', label: '1080p', description: 'Full HD', width: 1920, height: 1080 },
            { value: '4k', label: '4K', description: 'Ultra HD', width: 3840, height: 2160 }
        ],
        default: '1080p'
    },
    
    // Configuración de FPS
    fps: {
        options: [
            { value: 24, label: '24 FPS', description: 'Cine y películas' },
            { value: 30, label: '30 FPS', description: 'Televisión y contenido general' },
            { value: 60, label: '60 FPS', description: 'Contenido deportivo y gaming' }
        ],
        default: 30
    },
    
    // Configuración de plantillas
    templates: {
        categories: [
            { id: 'futuristic', name: 'Futurista', icon: 'fa-rocket', color: '#10B981' },
            { id: 'nature', name: 'Naturaleza', icon: 'fa-tree', color: '#22C55E' },
            { id: 'sci-fi', name: 'Ciencia Ficción', icon: 'fa-robot', color: '#3B82F6' },
            { id: 'fantasy', name: 'Fantasía', icon: 'fa-dragon', color: '#8B5CF6' },
            { id: 'technology', name: 'Tecnología', icon: 'fa-microchip', color: '#06B6D4' },
            { id: 'romance', name: 'Romance', icon: 'fa-heart', color: '#EC4899' },
            { id: 'abstract', name: 'Abstracto', icon: 'fa-shapes', color: '#F59E0B' },
            { id: 'vintage', name: 'Vintage', icon: 'fa-clock', color: '#6B7280' }
        ]
    },
    
    // Configuración de cola de generación
    queue: {
        maxConcurrent: 3,
        retryAttempts: 3,
        retryDelay: 5000,
        autoProcess: true,
        saveHistory: true
    },
    
    // Configuración de almacenamiento
    storage: {
        maxProjects: 50,
        maxVideosPerProject: 100,
        maxQueueItems: 20,
        autoSave: true,
        saveInterval: 30000 // 30 segundos
    },
    
    // Configuración de interfaz
    ui: {
        animations: {
            enabled: true,
            duration: 300,
            easing: 'ease-out',
            staggerDelay: 100
        },
        notifications: {
            enabled: true,
            duration: 3000,
            position: 'top-right'
        },
        sidebar: {
            width: 280,
            collapsed: false,
            autoCollapse: true
        },
        modals: {
            backdropClose: true,
            escapeClose: true,
            animationDuration: 200
        }
    },
    
    // Configuración de exportación
    export: {
        formats: ['mp4', 'webm', 'mov', 'avi'],
        defaultFormat: 'mp4',
        qualities: ['480p', '720p', '1080p', '4k'],
        defaultQuality: '1080p',
        includeMetadata: true,
        addWatermark: false
    },
    
    // Configuración de compartir
    share: {
        platforms: [
            { id: 'youtube', name: 'YouTube', icon: 'fa-youtube', color: '#FF0000' },
            { id: 'twitter', name: 'Twitter', icon: 'fa-twitter', color: '#1DA1F2' },
            { id: 'facebook', name: 'Facebook', icon: 'fa-facebook', color: '#1877F2' },
            { id: 'instagram', name: 'Instagram', icon: 'fa-instagram', color: '#E4405F' },
            { id: 'tiktok', name: 'TikTok', icon: 'fa-music', color: '#000000' },
            { id: 'linkedin', name: 'LinkedIn', icon: 'fa-linkedin', color: '#0A66C2' }
        ]
    },
    
    // Configuración de estadísticas
    analytics: {
        enabled: true,
        trackUsage: true,
        trackPerformance: true,
        trackErrors: true,
        retentionDays: 90
    },
    
    // Configuración de temas
    themes: {
        dark: {
            name: 'Oscuro',
            primary: '#10B981',
            secondary: '#059669',
            background: '#0F172A',
            surface: '#1E293B',
            text: '#F9FAFB',
            textSecondary: '#E5E7EB'
        },
        light: {
            name: 'Claro',
            primary: '#10B981',
            secondary: '#059669',
            background: '#FFFFFF',
            surface: '#F8FAFC',
            text: '#1F2937',
            textSecondary: '#6B7280'
        }
    },
    
    // Mensajes y textos
    messages: {
        errors: {
            emptyPrompt: 'Por favor ingresa una descripción para el video',
            generationFailed: 'Error al generar el video. Por favor intenta de nuevo.',
            queueFull: 'La cola de generación está llena. Espera a que se complete alguna tarea.',
            storageFull: 'Has alcanzado el límite de almacenamiento. Elimina algunos videos antiguos.',
            networkError: 'Error de conexión. Verifica tu conexión a internet.',
            invalidSettings: 'La configuración seleccionada no es válida. Por favor revisa los parámetros.'
        },
        success: {
            videoGenerated: '¡Video generado exitosamente!',
            projectCreated: 'Proyecto creado correctamente',
            settingsSaved: 'Configuración guardada',
            templateApplied: 'Plantilla aplicada',
            queueAdded: 'Video agregado a la cola'
        },
        info: {
            generationStarted: 'Generación iniciada...',
            processingQueue: 'Procesando cola de generación...',
            autoSave: 'Guardado automático',
            themeChanged: 'Tema cambiado'
        }
    },
    
    // Funciones de utilidad
    getModelConfig: function(modelId) {
        return this.models.available.find(model => model.id === modelId);
    },
    
    getStyleConfig: function(styleId) {
        return this.styles.available.find(style => style.id === styleId);
    },
    
    getTemplateCategory: function(categoryId) {
        return this.templates.categories.find(cat => cat.id === categoryId);
    },
    
    isValidResolution: function(resolution) {
        return this.resolution.options.some(opt => opt.value === resolution);
    },
    
    isValidDuration: function(duration) {
        return this.duration.options.some(opt => opt.value === duration);
    },
    
    getResolutionDimensions: function(resolution) {
        const res = this.resolution.options.find(opt => opt.value === resolution);
        return res ? { width: res.width, height: res.height } : null;
    },
    
    validateVideoSettings: function(settings) {
        const errors = [];
        
        if (!settings.prompt || settings.prompt.trim().length === 0) {
            errors.push('La descripción es requerida');
        }
        
        if (!this.getModelConfig(settings.model)) {
            errors.push('Modelo de IA no válido');
        }
        
        if (!this.isValidDuration(settings.duration)) {
            errors.push('Duración no válida');
        }
        
        if (!this.getStyleConfig(settings.style)) {
            errors.push('Estilo no válido');
        }
        
        if (!this.isValidResolution(settings.resolution)) {
            errors.push('Resolución no válida');
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    }
};

// Exportar configuración
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}