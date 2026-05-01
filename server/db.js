const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host:     '127.0.0.1',  
    user:     'root',
    password: process.env.DB_PASSWORD,   //$env:DB_PASSWORD=""        
    database: 'cities',
});

async function checkConnection() {
    try {
        await pool.getConnection();
        console.log("DB connect");
    } 
    catch (error) {
      console.error("DB connection error:", error.message);
    }
}
checkConnection();
module.exports = pool;