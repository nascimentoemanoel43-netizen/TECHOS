const mysql = require('mysql2/promise');

class DatabaseSingleton {
  static #pool;

  static obterConexao() {
    if (!DatabaseSingleton.#pool) {
      DatabaseSingleton.#pool = mysql.createPool({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        charset: 'utf8mb4'
      });
    }
    return DatabaseSingleton.#pool;
  }

  static async encerrar() {
    if (DatabaseSingleton.#pool) {
      await DatabaseSingleton.#pool.end();
      DatabaseSingleton.#pool = null;
    }
  }
}

module.exports = DatabaseSingleton;
