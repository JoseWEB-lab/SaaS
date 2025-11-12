const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const axios = require('axios');
const FormData = require('form-data');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static('public'));

// Configuración de Multer para uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'uploads/';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 100 * 1024 * 1024 } // 100MB límite
});

// Base de datos SQLite
const db = new sqlite3.Database('videoai.db');

// Inicializar base de datos
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        credits INTEGER DEFAULT 50,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS videos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        video_id TEXT UNIQUE NOT NULL,
        prompt TEXT NOT NULL,
        model TEXT NOT NULL,
        duration INTEGER NOT NULL,
        style TEXT NOT NULL,
        resolution TEXT NOT NULL,
        fps INTEGER NOT NULL,
        status TEXT DEFAULT 'pending',
        progress INTEGER DEFAULT 0,
        result_url TEXT,
        thumbnail_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        completed_at DATETIME,
        FOREIGN KEY(user_id) REFERENCES users(id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS templates (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT,
        prompt TEXT NOT NULL,
        model TEXT NOT NULL,
        duration INTEGER NOT NULL,
        style TEXT NOT NULL,
        resolution TEXT NOT NULL,
        fps INTEGER NOT NULL,
        thumbnail_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS generations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        video_id TEXT NOT NULL,
        model TEXT NOT NULL,
        duration INTEGER NOT NULL,
        style TEXT NOT NULL,
        status TEXT DEFAULT 'pending',
        progress INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(user_id) REFERENCES users(id)
    )`);
});

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'Token requerido' });
    }
    
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Token inválido' });
        }
        req.user = user;
        next();
    });
};

// Rutas de autenticación
app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Todos los campos son requeridos' });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        
        db.run(
            'INSERT INTO users (username, email, password, credits) VALUES (?, ?, ?, ?)',
            [username, email, hashedPassword, 50],
            function(err) {
                if (err) {
                    if (err.code === 'SQLITE_CONSTRAINT') {
                        return res.status(400).json({ error: 'Usuario o email ya existe' });
                    }
                    return res.status(500).json({ error: 'Error al registrar usuario' });
                }
                
                const token = jwt.sign({ userId: this.lastID, username }, JWT_SECRET, { expiresIn: '24h' });
                res.json({ token, user: { id: this.lastID, username, email, credits: 50 } });
            }
        );
    } catch (error) {
        res.status(500).json({ error: 'Error del servidor' });
    }
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: 'Usuario y contraseña requeridos' });
    }
    
    db.get('SELECT * FROM users WHERE username = ? OR email = ?', [username, username], async (err, user) => {
        if (err) {
            return res.status(500).json({ error: 'Error del servidor' });
        }
        
        if (!user) {
            return res.status(400).json({ error: 'Usuario no encontrado' });
        }
        
        try {
            const validPassword = await bcrypt.compare(password, user.password);
            if (!validPassword) {
                return res.status(400).json({ error: 'Contraseña incorrecta' });
            }
            
            const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
            res.json({ token, user: { id: user.id, username: user.username, email: user.email, credits: user.credits } });
        } catch (error) {
            res.status(500).json({ error: 'Error del servidor' });
        }
    });
});

// Rutas de usuario
app.get('/api/user/profile', authenticateToken, (req, res) => {
    db.get('SELECT id, username, email, credits, created_at FROM users WHERE id = ?', [req.user.userId], (err, user) => {
        if (err) {
            return res.status(500).json({ error: 'Error del servidor' });
        }
        
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        
        res.json(user);
    });
});

app.get('/api/user/stats', authenticateToken, (req, res) => {
    const userId = req.user.userId;
    
    db.get(`
        SELECT 
            COUNT(*) as videos_generated,
            SUM(duration) as total_duration,
            model as favorite_model
        FROM videos 
        WHERE user_id = ? 
        GROUP BY model 
        ORDER BY COUNT(*) DESC 
        LIMIT 1
    `, [userId], (err, stats) => {
        if (err) {
            return res.status(500).json({ error: 'Error del servidor' });
        }
        
        db.get('SELECT style, COUNT(*) as count FROM videos WHERE user_id = ? GROUP BY style ORDER BY count DESC LIMIT 1', [userId], (err, styleStats) => {
            if (err) {
                return res.status(500).json({ error: 'Error del servidor' });
            }
            
            db.get('SELECT credits FROM users WHERE id = ?', [userId], (err, user) => {
                if (err) {
                    return res.status(500).json({ error: 'Error del servidor' });
                }
                
                res.json({
                    videos_generated: stats?.videos_generated || 0,
                    total_duration: stats?.total_duration || 0,
                    favorite_model: stats?.favorite_model || null,
                    most_used_style: styleStats?.style || null,
                    credits: user.credits
                });
            });
        });
    });
});

// Rutas de generación de video
app.post('/api/videos/generate', authenticateToken, async (req, res) => {
    try {
        const { prompt, model, duration, style, resolution, fps, quality } = req.body;
        const userId = req.user.userId;
        
        // Validar entrada
        if (!prompt || !model || !duration || !style || !resolution || !fps) {
            return res.status(400).json({ error: 'Todos los campos son requeridos' });
        }
        
        // Verificar créditos
        db.get('SELECT credits FROM users WHERE id = ?', [userId], (err, user) => {
            if (err) {
                return res.status(500).json({ error: 'Error del servidor' });
            }
            
            if (user.credits < 1) {
                return res.status(402).json({ error: 'Créditos insuficientes' });
            }
            
            // Generar ID único para el video
            const videoId = uuidv4();
            
            // Insertar en base de datos
            db.run(
                'INSERT INTO videos (user_id, video_id, prompt, model, duration, style, resolution, fps, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [userId, videoId, prompt, model, duration, style, resolution, fps, 'pending'],
                function(err) {
                    if (err) {
                        return res.status(500).json({ error: 'Error al crear video' });
                    }
                    
                    // Descontar crédito
                    db.run('UPDATE users SET credits = credits - 1 WHERE id = ?', [userId]);
                    
                    // Iniciar generación asíncrona
                    generateVideoAsync(videoId, {
                        prompt,
                        model,
                        duration: parseInt(duration),
                        style,
                        resolution,
                        fps: parseInt(fps),
                        quality: quality || 3
                    });
                    
                    res.json({ 
                        videoId, 
                        status: 'pending', 
                        message: 'Video agregado a la cola de generación',
                        credits: user.credits - 1
                    });
                }
            );
        });
    } catch (error) {
        res.status(500).json({ error: 'Error del servidor' });
    }
});

// Función asíncrona para generar video
async function generateVideoAsync(videoId, settings) {
    try {
        // Actualizar estado a procesando
        db.run('UPDATE videos SET status = ?, progress = 5 WHERE video_id = ?', ['processing', 5]);
        
        // Simular proceso de generación
        const steps = [
            { progress: 15, delay: 2000, status: 'Analizando descripción...' },
            { progress: 30, delay: 3000, status: 'Generando frames iniciales...' },
            { progress: 50, delay: 4000, status: 'Procesando video...' },
            { progress: 75, delay: 3000, status: 'Aplicando efectos...' },
            { progress: 90, delay: 2000, status: 'Finalizando...' },
            { progress: 100, delay: 1000, status: 'Completado' }
        ];
        
        for (const step of steps) {
            await new Promise(resolve => setTimeout(resolve, step.delay));
            db.run('UPDATE videos SET progress = ?, status = ? WHERE video_id = ?', 
                [step.progress, step.status, videoId]);
        }
        
        // Generar URL de resultado simulada
        const resultUrl = `https://example.com/videos/${videoId}.mp4`;
        const thumbnailUrl = generateVideoThumbnail(settings.prompt);
        
        // Actualizar video como completado
        db.run(
            'UPDATE videos SET status = ?, result_url = ?, thumbnail_url = ?, completed_at = CURRENT_TIMESTAMP WHERE video_id = ?',
            ['completed', resultUrl, thumbnailUrl, videoId]
        );
        
    } catch (error) {
        console.error('Error en generación:', error);
        db.run('UPDATE videos SET status = ? WHERE video_id = ?', ['error', videoId]);
    }
}

// Generar thumbnail simulado
function generateVideoThumbnail(prompt) {
    const colors = ['10B981', '3B82F6', '8B5CF6', 'F59E0B', 'EF4444'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="%23${color}"/><rect x="20" y="20" width="280" height="140" fill="rgba(255,255,255,0.1)" rx="10"/><text x="160" y="90" font-family="Arial" font-size="14" fill="white" text-anchor="middle">${prompt.substring(0, 30)}...</text><circle cx="160" cy="120" r="20" fill="white" opacity="0.8"/><polygon points="150,110 170,120 150,130" fill="%23${color}"/></svg>`;
}

// Obtener estado de generación
app.get('/api/videos/:videoId/status', authenticateToken, (req, res) => {
    const { videoId } = req.params;
    const userId = req.user.userId;
    
    db.get('SELECT * FROM videos WHERE video_id = ? AND user_id = ?', [videoId, userId], (err, video) => {
        if (err) {
            return res.status(500).json({ error: 'Error del servidor' });
        }
        
        if (!video) {
            return res.status(404).json({ error: 'Video no encontrado' });
        }
        
        res.json({
            videoId: video.video_id,
            status: video.status,
            progress: video.progress,
            resultUrl: video.result_url,
            thumbnailUrl: video.thumbnail_url
        });
    });
});

// Obtener todos los videos del usuario
app.get('/api/videos', authenticateToken, (req, res) => {
    const userId = req.user.userId;
    
    db.all(
        'SELECT * FROM videos WHERE user_id = ? ORDER BY created_at DESC',
        [userId],
        (err, videos) => {
            if (err) {
                return res.status(500).json({ error: 'Error del servidor' });
            }
            
            res.json(videos);
        }
    );
});

// Rutas de plantillas
app.get('/api/templates', (req, res) => {
    const templates = [
        {
            id: 'cyberpunk-city',
            name: 'Ciudad Cyberpunk',
            category: 'futuristic',
            description: 'Metrópolis futurista con luces de neón y arquitectura avanzada',
            prompt: 'Cyberpunk city at night, neon lights, flying cars, towering skyscrapers, rain, atmospheric lighting, ultra detailed, cinematic',
            model: 'sora',
            duration: 15,
            style: 'cinematic',
            resolution: '1080p',
            fps: 30,
            thumbnail: '🏙️'
        },
        {
            id: 'nature-wonderland',
            name: 'Paraíso Natural',
            category: 'nature',
            description: 'Paisajes naturales vírgenes con efectos de agua y luz realistas',
            prompt: 'Lush forest waterfall, crystal clear water, sunlight filtering through trees, birds flying, peaceful nature scene, photorealistic',
            model: 'runway',
            duration: 10,
            style: 'realistic',
            resolution: '1080p',
            fps: 60,
            thumbnail: '🌲'
        },
        {
            id: 'space-odyssey',
            name: 'Odisea Espacial',
            category: 'sci-fi',
            description: 'Viaje interestelar con planetas, nebulosas y efectos espaciales',
            prompt: 'Spaceship traveling through colorful nebula, distant planets, stars, cosmic dust, epic space journey, cinematic lighting',
            model: 'pika',
            duration: 20,
            style: 'cinematic',
            resolution: '4k',
            fps: 24,
            thumbnail: '🚀'
        }
    ];
    
    res.json(templates);
});

// Rutas de cola de generación
app.get('/api/queue', authenticateToken, (req, res) => {
    const userId = req.user.userId;
    
    db.all(
        'SELECT * FROM videos WHERE user_id = ? AND status IN ("pending", "processing") ORDER BY created_at ASC',
        [userId],
        (err, queue) => {
            if (err) {
                return res.status(500).json({ error: 'Error del servidor' });
            }
            
            res.json(queue);
        }
    );
});

// WebSocket para actualizaciones en tiempo real
const http = require('http').createServer(app);
const io = require('socket.io')(http, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('Usuario conectado:', socket.id);
    
    socket.on('join-room', (userId) => {
        socket.join(`user-${userId}`);
    });
    
    socket.on('disconnect', () => {
        console.log('Usuario desconectado:', socket.id);
    });
});

// Función para enviar actualizaciones a usuarios
function sendUpdateToUser(userId, data) {
    io.to(`user-${userId}`).emit('video-update', data);
}

// Iniciar servidor
http.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});

// Manejo de errores no capturados
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});