const Pool = require("pg").Pool;

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "studentdb",
    password: "StudentDB2026!", // Replace with the password you chose
    port: 5432,
});

module.exports = pool;