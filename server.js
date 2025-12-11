// server.js - simple Express server serving static site and storing orders in SQLite
const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from project root
app.use(express.static(path.join(__dirname)));

// Database: choose MySQL if env provided, otherwise fallback to SQLite
const useMysql = Boolean(process.env.MYSQL_HOST || process.env.USE_MYSQL);
let mysqlPool = null;
let db = null; // sqlite db if fallback

async function initDatabases() {
  if (useMysql) {
    try {
      mysqlPool = await mysql.createPool({
        host: process.env.MYSQL_HOST || 'localhost',
        user: process.env.MYSQL_USER || 'root',
        password: process.env.MYSQL_PASSWORD || '',
        database: process.env.MYSQL_DATABASE || 'ironworks',
        port: process.env.MYSQL_PORT ? parseInt(process.env.MYSQL_PORT) : 3306,
        waitForConnections: true,
        connectionLimit: 10,
        charset: 'utf8mb4'
      });
      console.log('Connected to MySQL DB');
    } catch (err) {
      console.error('MySQL connection error', err.message || err);
      process.exit(1);
    }
  } else {
    db = new sqlite3.Database(path.join(__dirname, 'orders.db'), (err) => {
      if (err) console.error('DB open error', err);
      else console.log('Connected to SQLite DB');
    });
  }
}

// API: create order
app.post('/api/orders', async (req, res) => {
  const { name, phone, email, details } = req.body || {};
  if (!name || !details) {
    return res.status(400).json({ ok: false, message: 'name and details are required' });
  }

  try {
    if (useMysql && mysqlPool) {
      const [result] = await mysqlPool.execute(
        'INSERT INTO orders (name, phone, email, details) VALUES (?, ?, ?, ?)',
        [name, phone || null, email || null, details]
      );
      return res.json({ ok: true, id: result.insertId });
    } else if (db) {
      const stmt = db.prepare('INSERT INTO orders (name, phone, email, details) VALUES (?, ?, ?, ?)');
      stmt.run(name, phone || null, email || null, details, function(err) {
        if (err) {
          console.error('Insert error', err);
          return res.status(500).json({ ok: false, message: 'DB insert failed' });
        }
        res.json({ ok: true, id: this.lastID });
      });
      stmt.finalize();
      return;
    }
  } catch (err) {
    console.error('Insert error', err);
    return res.status(500).json({ ok: false, message: 'DB insert failed' });
  }
});

// API: list orders (for admin) - simple, not authenticated (you can secure later)
app.get('/api/orders', async (req, res) => {
  try {
    if (useMysql && mysqlPool) {
      const [rows] = await mysqlPool.query('SELECT id, name, phone, email, details, created_at FROM orders ORDER BY created_at DESC LIMIT 100');
      return res.json({ ok: true, orders: rows });
    } else if (db) {
      db.all('SELECT id, name, phone, email, details, created_at FROM orders ORDER BY created_at DESC LIMIT 100', (err, rows) => {
        if (err) return res.status(500).json({ ok: false, message: 'DB read failed' });
        res.json({ ok: true, orders: rows });
      });
      return;
    }
  } catch (err) {
    console.error('Read error', err);
    return res.status(500).json({ ok: false, message: 'DB read failed' });
  }
});

// API: delete order
app.delete('/api/orders/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  if (!id) return res.status(400).json({ ok: false, message: 'Invalid order id' });
  try {
    if (useMysql && mysqlPool) {
      const [result] = await mysqlPool.execute('DELETE FROM orders WHERE id = ?', [id]);
      return res.json({ ok: true, deleted: result.affectedRows });
    } else if (db) {
      db.run('DELETE FROM orders WHERE id = ?', [id], function(err) {
        if (err) return res.status(500).json({ ok: false, message: 'DB delete failed' });
        res.json({ ok: true, deleted: this.changes });
      });
      return;
    }
  } catch (err) {
    console.error('Delete error', err);
    return res.status(500).json({ ok: false, message: 'DB delete failed' });
  }
});

// Initialize DBs and start server
initDatabases().then(() => {
  const HOST = process.env.HOST || '127.0.0.1';
  // Try to start server, with a simple fallback: if the chosen port is unavailable
  // or permission denied, try the next ports (up to maxTries).
  const maxTries = 10;

  function tryListen(port, attemptsLeft) {
    const server = app.listen(port, HOST, () => {
      console.log(`Server listening on http://${HOST}:${port}`);
    });

    server.on('error', (err) => {
      if (err && (err.code === 'EACCES' || err.code === 'EADDRINUSE')) {
        console.error(`${err.code} when binding to ${HOST}:${port} - ${err.message}`);
        server.close && server.close();
        if (attemptsLeft > 0) {
          const nextPort = port + 1;
          console.log(`Trying port ${nextPort} (${attemptsLeft - 1} tries left)...`);
          tryListen(nextPort, attemptsLeft - 1);
        } else {
          console.error('All retries exhausted. Try running with elevated privileges or choose a different port via PORT env var.');
          process.exit(1);
        }
      } else {
        console.error('Server error', err);
        process.exit(1);
      }
    });
  }

  // Prefer a high default port to avoid Windows reserved port ranges; allow override via PORT env var
  const startPort = parseInt(process.env.PORT, 10) || 50000;
  tryListen(startPort, maxTries);

}).catch(err => {
  console.error('Failed to initialize databases', err);
  process.exit(1);
});
