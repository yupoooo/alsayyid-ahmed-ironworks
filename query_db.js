// query_db.js - list orders in orders.db
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'orders.db');

const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
  if (err) {
    console.error('Cannot open DB:', err.message);
    process.exit(1);
  }
});

db.serialize(() => {
  db.all('SELECT id, name, phone, email, details, created_at FROM orders ORDER BY created_at DESC LIMIT 100', (err, rows) => {
    if (err) {
      console.error('Query error:', err.message);
      process.exit(1);
    }
    if (!rows || rows.length === 0) {
      console.log('No orders found in orders.db');
    } else {
      console.log(`Found ${rows.length} orders:`);
      rows.forEach(r => {
        console.log('---');
        console.log(`id: ${r.id}`);
        console.log(`name: ${r.name}`);
        console.log(`phone: ${r.phone}`);
        console.log(`email: ${r.email}`);
        console.log(`details: ${r.details}`);
        console.log(`created_at: ${r.created_at}`);
      });
    }
    db.close();
  });
});
