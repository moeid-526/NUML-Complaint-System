const sql = require('mssql');

// Use Windows Authentication (Integrated Security)
const dbConfig = {
  server: 'DESKTOP-1VNNIKF',  // e.g., 'localhost' or your server's IP address
  database: 'UserLogin',
  options: {
    encrypt: true, // Set this to true if you're using Azure SQL or encrypted connections
    trustServerCertificate: true // Use this to trust the server's certificate
  },
  // No need to specify 'authentication' for Windows Authentication
  // The default behavior is Windows Authentication when no username or password is provided
};

const connectDB = async () => {
  try {
    await sql.connect(dbConfig);
    console.log('Connected to the database!');
  } catch (err) {
    console.error('Database connection failed:', err);
  }
};

module.exports = { sql, connectDB };
