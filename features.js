// Funcionalidades adicionales para VideoAI Pro

// Sistema de gestión de proyectos
class ProjectManager {
    constructor() {
        this.projects = this.loadProjects();
        this.currentProject = null;
    }
    
    loadProjects() {
        const stored = localStorage.getItem('videoai-projects');
        return stored ? JSON.parse(stored) : [];
    }
    
    saveProjects() {
        localStorage.setItem('videoai-projects', JSON.stringify(this.projects));
    }
    
    createProject(name, description, settings = {}) {
        const project = {
            id: Date.now().toString(),
            name,
            description,
            settings,
            videos: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        this.projects.push(project);
        this.saveProjects();
        return project;
    }
    
    deleteProject(projectId) {
        this.projects = this.projects.filter(p => p.id !== projectId);
        this.saveProjects();
    }
    
    addVideoToProject(projectId, videoData) {
        const project = this.projects.find(p => p.id === projectId);
        if (project) {
            project.videos.push({
                id: Date.now().toString(),
                ...videoData,
                createdAt: new Date().toISOString()
            });
            project.updatedAt = new Date().toISOString();
            this.saveProjects();
        }
    }
    
    getProjectVideos(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        return project ? project.videos : [];
    }
}

// Sistema de plantillas avanzado
class TemplateSystem {
    constructor() {
        this.templates = this.loadTemplates();
    }
    
    loadTemplates() {
        const defaultTemplates = [
            {
                id: 'cyberpunk-city',
                name: 'Ciudad Cyberpunk',
                category: 'futuristic',
                description: 'Metrópolis futurista con luces de neón y arquitectura avanzada',
                prompt: 'Cyberpunk city at night, neon lights, flying cars, towering skyscrapers, rain, atmospheric lighting, ultra detailed, cinematic',
                settings: {
                    model: 'sora',
                    duration: 15,
                    style: 'cinematic',
                    resolution: '1080p',
                    fps: 30
                },
                thumbnail: 'cyberpunk-thumb'
            },
            {
                id: 'nature-wonderland',
                name: 'Paraíso Natural',
                category: 'nature',
                description: 'Paisajes naturales vírgenes con efectos de agua y luz realistas',
                prompt: 'Lush forest waterfall, crystal clear water, sunlight filtering through trees, birds flying, peaceful nature scene, photorealistic',
                settings: {
                    model: 'runway',
                    duration: 10,
                    style: 'realistic',
                    resolution: '1080p',
                    fps: 60
                },
                thumbnail: 'nature-thumb'
            },
            {
                id: 'space-odyssey',
                name: 'Odisea Espacial',
                category: 'sci-fi',
                description: 'Viaje interestelar con planetas, nebulosas y efectos espaciales',
                prompt: 'Spaceship traveling through colorful nebula, distant planets, stars, cosmic dust, epic space journey, cinematic lighting',
                settings: {
                    model: 'pika',
                    duration: 20,
                    style: 'cinematic',
                    resolution: '4k',
                    fps: 24
                },
                thumbnail: 'space-thumb'
            },
            {
                id: 'fantasy-realm',
                name: 'Reino de Fantasía',
                category: 'fantasy',
                description: 'Mundo mágico con criaturas mitológicas y paisajes encantados',
                prompt: 'Magical fantasy realm with dragons, floating islands, glowing crystals, mystical atmosphere, ethereal lighting, fantasy art style',
                settings: {
                    model: 'stable-video',
                    duration: 15,
                    style: 'artistic',
                    resolution: '1080p',
                    fps: 30
                },
                thumbnail: 'fantasy-thumb'
            },
            {
                id: 'tech-interface',
                name: 'Interfaz Tecnológica',
                category: 'technology',
                description: 'HUD futurista y interfaces digitales avanzadas',
                prompt: 'Futuristic holographic interface, digital displays, glowing data streams, high-tech control panel, sci-fi UI',
                settings: {
                    model: 'kaiber',
                    duration: 12,
                    style: 'animated',
                    resolution: '720p',
                    fps: 30
                },
                thumbnail: 'tech-thumb'
            },
            {
                id: 'romantic-sunset',
                name: 'Atardecer Romántico',
                category: 'romance',
                description: 'Escena romántica con luz dorada y atmósfera cálida',
                prompt: 'Romantic sunset scene, golden hour lighting, couple silhouette, warm atmosphere, soft colors, dreamy mood',
                settings: {
                    model: 'genmo',
                    duration: 10,
                    style: 'cinematic',
                    resolution: '1080p',
                    fps: 24
                },
                thumbnail: 'romance-thumb'
            }
        ];
        
        const stored = localStorage.getItem('videoai-templates');
        return stored ? [...defaultTemplates, ...JSON.parse(stored)] : defaultTemplates;
    }
    
    saveTemplates() {
        const customTemplates = this.templates.filter(t => t.custom);
        localStorage.setItem('videoai-templates', JSON.stringify(customTemplates));
    }
    
    createCustomTemplate(templateData) {
        const template = {
            id: Date.now().toString(),
            ...templateData,
            custom: true,
            createdAt: new Date().toISOString()
        };
        
        this.templates.push(template);
        this.saveTemplates();
        return template;
    }
    
    getTemplatesByCategory(category) {
        return this.templates.filter(t => t.category === category);
    }
    
    searchTemplates(query) {
        return this.templates.filter(t => 
            t.name.toLowerCase().includes(query.toLowerCase()) ||
            t.description.toLowerCase().includes(query.toLowerCase()) ||
            t.category.toLowerCase().includes(query.toLowerCase())
        );
    }
    
    applyTemplate(templateId) {
        const template = this.templates.find(t => t.id === templateId);
        if (template) {
            // Apply template settings to the form
            document.getElementById('prompt-input').value = template.prompt;
            document.getElementById('model-select').value = template.settings.model;
            document.getElementById('duration-select').value = template.settings.duration;
            
            // Apply style
            const styleBtn = document.querySelector(`[data-style="${template.settings.style}"]`);
            if (styleBtn) {
                styleBtn.click();
            }
            
            return template;
        }
        return null;
    }
}

// Sistema de colas de generación
class GenerationQueue {
    constructor() {
        this.queue = this.loadQueue();
        this.processing = false;
        this.startProcessing();
    }
    
    loadQueue() {
        const stored = localStorage.getItem('videoai-queue');
        return stored ? JSON.parse(stored) : [];
    }
    
    saveQueue() {
        localStorage.setItem('videoai-queue', JSON.stringify(this.queue));
        this.updateQueueDisplay();
    }
    
    addToQueue(videoRequest) {
        const queueItem = {
            id: Date.now().toString(),
            ...videoRequest,
            status: 'pending',
            progress: 0,
            createdAt: new Date().toISOString()
        };
        
        this.queue.push(queueItem);
        this.saveQueue();
        
        if (!this.processing) {
            this.startProcessing();
        }
        
        return queueItem;
    }
    
    removeFromQueue(itemId) {
        this.queue = this.queue.filter(item => item.id !== itemId);
        this.saveQueue();
    }
    
    updateQueueItem(itemId, updates) {
        const item = this.queue.find(item => item.id === itemId);
        if (item) {
            Object.assign(item, updates);
            this.saveQueue();
        }
    }
    
    async startProcessing() {
        if (this.processing || this.queue.length === 0) {
            return;
        }
        
        this.processing = true;
        
        while (this.queue.length > 0) {
            const item = this.queue.find(item => item.status === 'pending');
            if (!item) break;
            
            await this.processQueueItem(item);
        }
        
        this.processing = false;
    }
    
    async processQueueItem(item) {
        this.updateQueueItem(item.id, { status: 'processing' });
        
        // Simulate video generation process
        for (let progress = 0; progress <= 100; progress += Math.random() * 15) {
            this.updateQueueItem(item.id, { 
                progress: Math.min(progress, 100),
                status: progress < 100 ? 'processing' : 'completed'
            });
            
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        
        // Mark as completed and add to library
        this.updateQueueItem(item.id, { 
            status: 'completed',
            progress: 100,
            completedAt: new Date().toISOString()
        });
        
        // Add to library
        if (window.projectManager) {
            window.projectManager.addVideoToProject('default', {
                prompt: item.prompt,
                model: item.model,
                duration: item.duration,
                settings: item.settings
            });
        }
        
        // Remove from queue after 5 seconds
        setTimeout(() => {
            this.removeFromQueue(item.id);
        }, 5000);
    }
    
    updateQueueDisplay() {
        const queueContainer = document.getElementById('generation-queue');
        if (!queueContainer) return;
        
        if (this.queue.length === 0) {
            queueContainer.innerHTML = `
                <div class="text-center py-12">
                    <i class="fas fa-clock text-6xl text-gray-600 mb-4"></i>
                    <h4 class="text-xl font-semibold mb-2">Cola vacía</h4>
                    <p class="text-gray-400">No hay videos en proceso de generación</p>
                </div>
            `;
            return;
        }
        
        queueContainer.innerHTML = this.queue.map(item => `
            <div class="queue-item">
                <div class="flex items-center justify-between mb-3">
                    <h4 class="font-semibold truncate">${item.prompt.substring(0, 40)}...</h4>
                    <span class="text-xs px-2 py-1 rounded ${this.getStatusClass(item.status)}">${this.getStatusText(item.status)}</span>
                </div>
                
                <div class="flex items-center justify-between text-sm text-gray-400 mb-2">
                    <span>${item.model.toUpperCase()}</span>
                    <span>${item.duration}s</span>
                </div>
                
                ${item.status === 'processing' ? `
                    <div class="w-full bg-gray-700 rounded-full h-2 mb-2">
                        <div class="progress-bar h-2 rounded-full" style="width: ${item.progress}%"></div>
                    </div>
                    <div class="flex justify-between text-xs text-gray-400">
                        <span>Procesando...</span>
                        <span>${Math.round(item.progress)}%</span>
                    </div>
                ` : ''}
            </div>
        `).join('');
    }
    
    getStatusClass(status) {
        const classes = {
            'pending': 'bg-yellow-500/20 text-yellow-400',
            'processing': 'bg-blue-500/20 text-blue-400',
            'completed': 'bg-green-500/20 text-green-400',
            'error': 'bg-red-500/20 text-red-400'
        };
        return classes[status] || classes['pending'];
    }
    
    getStatusText(status) {
        const texts = {
            'pending': 'Pendiente',
            'processing': 'Procesando',
            'completed': 'Completado',
            'error': 'Error'
        };
        return texts[status] || status;
    }
}

// Sistema de análisis y estadísticas
class AnalyticsSystem {
    constructor() {
        this.stats = this.loadStats();
    }
    
    loadStats() {
        const stored = localStorage.getItem('videoai-stats');
        return stored ? JSON.parse(stored) : {
            videosGenerated: 0,
            totalDuration: 0,
            favoriteModel: null,
            mostUsedStyle: null,
            generationTimes: [],
            modelUsage: {},
            styleUsage: {}
        };
    }
    
    saveStats() {
        localStorage.setItem('videoai-stats', JSON.stringify(this.stats));
    }
    
    recordGeneration(videoData) {
        this.stats.videosGenerated++;
        this.stats.totalDuration += parseInt(videoData.duration);
        
        // Track model usage
        if (!this.stats.modelUsage[videoData.model]) {
            this.stats.modelUsage[videoData.model] = 0;
        }
        this.stats.modelUsage[videoData.model]++;
        
        // Track style usage
        if (!this.stats.styleUsage[videoData.style]) {
            this.stats.styleUsage[videoData.style] = 0;
        }
        this.stats.styleUsage[videoData.style]++;
        
        // Update favorites
        this.stats.favoriteModel = Object.keys(this.stats.modelUsage)
            .reduce((a, b) => this.stats.modelUsage[a] > this.stats.modelUsage[b] ? a : b);
            
        this.stats.mostUsedStyle = Object.keys(this.stats.styleUsage)
            .reduce((a, b) => this.stats.styleUsage[a] > this.stats.styleUsage[b] ? a : b);
        
        this.saveStats();
        this.updateStatsDisplay();
    }
    
    updateStatsDisplay() {
        const statsElements = {
            'videos-generated': this.stats.videosGenerated,
            'total-duration': Math.round(this.stats.totalDuration) + 's',
            'favorite-model': this.stats.favoriteModel || 'Ninguno',
            'most-used-style': this.stats.mostUsedStyle || 'Ninguno'
        };
        
        Object.entries(statsElements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });
    }
    
    getGenerationStats() {
        return {
            ...this.stats,
            averageDuration: this.stats.videosGenerated > 0 ? 
                Math.round(this.stats.totalDuration / this.stats.videosGenerated) : 0,
            modelDistribution: this.stats.modelUsage,
            styleDistribution: this.stats.styleUsage
        };
    }
}

// Sistema de exportación y compatibilidad
class ExportSystem {
    constructor() {
        this.formats = ['mp4', 'webm', 'mov', 'avi'];
        this.qualities = ['480p', '720p', '1080p', '4k'];
    }
    
    generateExportOptions() {
        return {
            formats: this.formats,
            qualities: this.qualities,
            defaultFormat: 'mp4',
            defaultQuality: '1080p'
        };
    }
    
    exportVideo(videoData, options = {}) {
        const exportOptions = {
            format: options.format || 'mp4',
            quality: options.quality || '1080p',
            includeMetadata: options.includeMetadata !== false,
            compress: options.compress || false
        };
        
        // Simulate export process
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    filename: `video_${Date.now()}.${exportOptions.format}`,
                    size: this.calculateFileSize(exportOptions.quality, exportOptions.format),
                    duration: videoData.duration,
                    exportOptions
                });
            }, 2000);
        });
    }
    
    calculateFileSize(quality, format) {
        const sizeMap = {
            '480p': { mp4: '5MB', webm: '4MB', mov: '8MB', avi: '12MB' },
            '720p': { mp4: '15MB', webm: '12MB', mov: '20MB', avi: '25MB' },
            '1080p': { mp4: '30MB', webm: '25MB', mov: '45MB', avi: '55MB' },
            '4k': { mp4: '80MB', webm: '70MB', mov: '120MB', avi: '150MB' }
        };
        
        return sizeMap[quality]?.[format] || 'Unknown';
    }
    
    shareVideo(videoData, platform) {
        const shareUrls = {
            'youtube': 'https://www.youtube.com/upload',
            'twitter': 'https://twitter.com/intent/tweet',
            'facebook': 'https://www.facebook.com/sharer/sharer.php',
            'instagram': 'https://www.instagram.com/',
            'tiktok': 'https://www.tiktok.com/upload'
        };
        
        return shareUrls[platform] || '#';
    }
}

// Inicialización de sistemas
function initializeAdvancedFeatures() {
    // Inicializar gestor de proyectos
    window.projectManager = new ProjectManager();
    
    // Inicializar sistema de plantillas
    window.templateSystem = new TemplateSystem();
    
    // Inicializar cola de generación
    window.generationQueue = new GenerationQueue();
    
    // Inicializar sistema de análisis
    window.analyticsSystem = new AnalyticsSystem();
    
    // Inicializar sistema de exportación
    window.exportSystem = new ExportSystem();
    
    // Actualizar estadísticas iniciales
    window.analyticsSystem.updateStatsDisplay();
}

// Funciones de utilidad adicionales
function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return minutes > 0 ? `${minutes}m ${remainingSeconds}s` : `${remainingSeconds}s`;
}

function formatFileSize(bytes) {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
}

function generateThumbnail() {
    // Simulate thumbnail generation
    const colors = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150"><rect width="200" height="150" fill="${color.replace('#', '%23')}"/><circle cx="100" cy="75" r="30" fill="white" opacity="0.8"/><polygon points="85,60 115,75 85,90" fill="${color.replace('#', '%23')}"/></svg>`;
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAdvancedFeatures);
} else {
    initializeAdvancedFeatures();
}

// Exportar sistemas para uso global
window.AdvancedFeatures = {
    ProjectManager,
    TemplateSystem,
    GenerationQueue,
    AnalyticsSystem,
    ExportSystem,
    formatDuration,
    formatFileSize,
    generateThumbnail
};