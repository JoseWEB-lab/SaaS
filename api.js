// Configuración de APIs externas para VideoAI Pro

const API_CONFIG = {
    // Hugging Face API
    huggingface: {
        baseURL: 'https://api-inference.huggingface.co/models',
        apiKey: process.env.HUGGINGFACE_API_KEY || 'your-huggingface-api-key',
        models: {
            textToVideo: 'damo-vilab/text-to-video-ms-1.7b',
            imageToVideo: 'cerspense/zeroscope_v2_576w',
            videoToVideo: 'stabilityai/stable-video-diffusion-img2vid-xt'
        },
        timeout: 60000, // 60 segundos
        maxRetries: 3
    },
    
    // Replicate API
    replicate: {
        baseURL: 'https://api.replicate.com/v1',
        apiKey: process.env.REPLICATE_API_KEY || 'your-replicate-api-key',
        models: {
            svd: 'stability-ai/stable-video-diffusion:3f0457e4619daac51203afa7f5d5f9ed415348f6',
            zeroscope: 'anotherjesse/zeroscope-v2-xl:9f74748a05a7b4e1f2b3a8b4c5d6e7f8',
            animateDiff: 'guoyww/animatediff:7b6b5c5a5c5d6e7f8g9h0i1j2k3l4m5n6'
        },
        webhookURL: process.env.WEBHOOK_URL || 'https://your-app.com/webhook/replicate'
    },
    
    // Runway ML API
    runway: {
        baseURL: 'https://api.runwayml.com/v1',
        apiKey: process.env.RUNWAY_API_KEY || 'your-runway-api-key',
        models: {
            gen2: 'gen2',
            gen1: 'gen1'
        }
    },
    
    // Pika Labs API (simulada)
    pika: {
        baseURL: 'https://api.pika.art/v1',
        apiKey: process.env.PIKA_API_KEY || 'your-pika-api-key',
        webhookURL: process.env.WEBHOOK_URL || 'https://your-app.com/webhook/pika'
    },
    
    // Kaiber API
    kaiber: {
        baseURL: 'https://api.kaiber.ai/v1',
        apiKey: process.env.KAIBER_API_KEY || 'your-kaiber-api-key'
    },
    
    // OpenAI API (para futuras integraciones)
    openai: {
        baseURL: 'https://api.openai.com/v1',
        apiKey: process.env.OPENAI_API_KEY || 'your-openai-api-key'
    },
    
    // Google Cloud Storage
    gcp: {
        projectId: process.env.GCP_PROJECT_ID || 'your-project-id',
        bucketName: process.env.GCP_BUCKET_NAME || 'videoai-pro-bucket',
        credentials: process.env.GCP_CREDENTIALS || 'path-to-service-account.json'
    },
    
    // Firebase
    firebase: {
        apiKey: process.env.FIREBASE_API_KEY,
        authDomain: process.env.FIREBASE_AUTH_DOMAIN,
        projectId: process.env.FIREBASE_PROJECT_ID,
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
        messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
        appId: process.env.FIREBASE_APP_ID
    },
    
    // Stripe (para pagos)
    stripe: {
        publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
        secretKey: process.env.STRIPE_SECRET_KEY,
        webhookSecret: process.env.STRIPE_WEBHOOK_SECRET
    },
    
    // SendGrid (para emails)
    sendgrid: {
        apiKey: process.env.SENDGRID_API_KEY,
        fromEmail: process.env.FROM_EMAIL || 'noreply@videoai.pro'
    },
    
    // Cloudinary (para almacenamiento de imágenes)
    cloudinary: {
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        apiKey: process.env.CLOUDINARY_API_KEY,
        apiSecret: process.env.CLOUDINARY_API_SECRET
    }
};

// Funciones de utilidad para APIs
const apiUtils = {
    // Headers de autenticación
    getHeaders: (apiType) => {
        const config = API_CONFIG[apiType];
        if (!config) return {};
        
        switch (apiType) {
            case 'huggingface':
                return {
                    'Authorization': `Bearer ${config.apiKey}`,
                    'Content-Type': 'application/json'
                };
            case 'replicate':
                return {
                    'Authorization': `Token ${config.apiKey}`,
                    'Content-Type': 'application/json'
                };
            case 'runway':
                return {
                    'Authorization': `Bearer ${config.apiKey}`,
                    'Content-Type': 'application/json'
                };
            default:
                return {
                    'Authorization': `Bearer ${config.apiKey}`,
                    'Content-Type': 'application/json'
                };
        }
    },
    
    // Manejo de errores
    handleApiError: (error, apiType) => {
        console.error(`Error en API ${apiType}:`, error);
        
        if (error.response) {
            // Error de respuesta del servidor
            return {
                error: true,
                message: error.response.data?.error || `Error ${apiType}`,
                status: error.response.status
            };
        } else if (error.request) {
            // Error de red
            return {
                error: true,
                message: `Error de conexión con ${apiType}`,
                status: 503
            };
        } else {
            // Error de configuración
            return {
                error: true,
                message: `Error de configuración en ${apiType}`,
                status: 500
            };
        }
    },
    
    // Retry logic
    async retryApiCall(apiCall, maxRetries = 3, delay = 1000) {
        for (let i = 0; i < maxRetries; i++) {
            try {
                return await apiCall();
            } catch (error) {
                if (i === maxRetries - 1) throw error;
                await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
            }
        }
    },
    
    // Validación de configuración
    validateConfig: (apiType) => {
        const config = API_CONFIG[apiType];
        if (!config) return false;
        
        // Verificar API key
        if (!config.apiKey || config.apiKey.includes('your-')) {
            console.warn(`API key no configurada para ${apiType}`);
            return false;
        }
        
        return true;
    }
};

module.exports = { API_CONFIG, apiUtils };