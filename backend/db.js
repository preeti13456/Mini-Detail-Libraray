const { Pool } = require("pg");

const pool = new Pool({
    host: "localhost",
    user: "postgres",
    password: "your_password",
    database: "Piaxis_local",
    port: 5432,
});

module.exports = pool;