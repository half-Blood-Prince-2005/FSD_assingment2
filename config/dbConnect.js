import mysql from 'mysql2/promise'


export const pool = mysql.createPool({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "Aranya@2005",
    database: "fsd_assingment2",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})