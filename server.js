const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('.'));

// Database setup
const db = new sqlite3.Database('educenter.db', (err) => {
    if (err) {
        console.error('Database connection error:', err.message);
    } else {
        console.log('Connected to SQLite database');
        createTables();
    }
});

// Create tables
function createTables() {
    db.run(`
        CREATE TABLE IF NOT EXISTS course_submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            course TEXT NOT NULL,
            message TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            status TEXT DEFAULT 'pending'
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS courses (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            description TEXT,
            duration TEXT,
            price TEXT,
            icon TEXT,
            color TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT,
            message TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
}

// Telegram configuration
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN_HERE';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || 'YOUR_CHAT_ID_HERE';

// Send message to Telegram
async function sendToTelegram(data, type = 'course') {
    try {
        let message = '';
        
        if (type === 'course') {
            message = `
🆕 Yangi Kursga Ro'yxatdan O'tish

👤 Ism: ${data.name}
📧 Email: ${data.email}
📱 Telefon: ${data.phone}
📚 Kurs: ${data.course}
💬 Xabar: ${data.message || 'Xabar yo\'q'}

📅 Vaqt: ${new Date().toLocaleString('uz-UZ')}
            `;
        } else if (type === 'contact') {
            message = `
📞 Yangi Kontakt Xabari

👤 Ism: ${data.name}
📧 Email: ${data.email}
📱 Telefon: ${data.phone || 'Kiritilmagan'}
💬 Xabar: ${data.message}

📅 Vaqt: ${new Date().toLocaleString('uz-UZ')}
            `;
        }

        const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
        
        const response = await axios.post(telegramUrl, {
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'HTML'
        });

        return response.data;
    } catch (error) {
        console.error('Telegram error:', error.message);
        throw error;
    }
}

// Routes

// Home route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Submit course application
app.post('/api/submit-course', async (req, res) => {
    try {
        const { name, email, phone, course, message } = req.body;

        // Validate required fields
        if (!name || !email || !phone || !course) {
            return res.status(400).json({
                success: false,
                message: 'Barcha majburiy maydonlar to\'ldirilishi kerak'
            });
        }

        // Save to database
        db.run(
            `INSERT INTO course_submissions (name, email, phone, course, message) 
             VALUES (?, ?, ?, ?, ?)`,
            [name, email, phone, course, message || ''],
            function(err) {
                if (err) {
                    console.error('Database error:', err);
                    return res.status(500).json({
                        success: false,
                        message: 'Ma\'lumotlar saqlanmadi'
                    });
                }

                console.log('Course submission saved with ID:', this.lastID);
            }
        );

        // Send to Telegram
        try {
            await sendToTelegram(req.body, 'course');
        } catch (telegramError) {
            console.error('Telegram notification failed:', telegramError);
            // Don't fail the request if Telegram fails
        }

        res.json({
            success: true,
            message: 'Arizangiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.'
        });

    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({
            success: false,
            message: 'Server xatoligi yuz berdi'
        });
    }
});

// Submit contact form
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        // Validate required fields
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Ism, email va xabar majburiy'
            });
        }

        // Save to database
        db.run(
            `INSERT INTO contacts (name, email, phone, message) 
             VALUES (?, ?, ?, ?)`,
            [name, email, phone || '', message],
            function(err) {
                if (err) {
                    console.error('Database error:', err);
                    return res.status(500).json({
                        success: false,
                        message: 'Ma\'lumotlar saqlanmadi'
                    });
                }

                console.log('Contact saved with ID:', this.lastID);
            }
        );

        // Send to Telegram
        try {
            await sendToTelegram(req.body, 'contact');
        } catch (telegramError) {
            console.error('Telegram notification failed:', telegramError);
        }

        res.json({
            success: true,
            message: 'Xabaringiz muvaffaqiyatli yuborildi!'
        });

    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({
            success: false,
            message: 'Server xatoligi yuz berdi'
        });
    }
});

// Get courses
app.get('/api/courses', (req, res) => {
    db.all('SELECT * FROM courses ORDER BY created_at DESC', (err, rows) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({
                success: false,
                message: 'Kurslar yuklanmadi'
            });
        }

        res.json({
            success: true,
            courses: rows
        });
    });
});

// Get submissions (admin only)
app.get('/api/submissions', (req, res) => {
    db.all('SELECT * FROM course_submissions ORDER BY timestamp DESC', (err, rows) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({
                success: false,
                message: 'Arizalar yuklanmadi'
            });
        }

        res.json({
            success: true,
            submissions: rows
        });
    });
});

// Get contacts (admin only)
app.get('/api/contacts', (req, res) => {
    db.all('SELECT * FROM contacts ORDER BY timestamp DESC', (err, rows) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({
                success: false,
                message: 'Kontaktlar yuklanmadi'
            });
        }

        res.json({
            success: true,
            contacts: rows
        });
    });
});

// Update submission status
app.put('/api/submissions/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    db.run(
        'UPDATE course_submissions SET status = ? WHERE id = ?',
        [status, id],
        function(err) {
            if (err) {
                console.error('Database error:', err);
                return res.status(500).json({
                    success: false,
                    message: 'Status yangilanmadi'
                });
            }

            res.json({
                success: true,
                message: 'Status muvaffaqiyatli yangilandi'
            });
        }
    );
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        message: 'Ichki server xatoligi'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Sahifa topilmadi'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Visit: http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('Shutting down server...');
    db.close((err) => {
        if (err) {
            console.error('Database close error:', err.message);
        } else {
            console.log('Database connection closed');
        }
        process.exit(0);
    });
});

module.exports = app;
