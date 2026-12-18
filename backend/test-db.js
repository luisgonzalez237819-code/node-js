const pool = require('./config/database');

async function probarConexion() {
    try {
        const resultado = await pool.query(
            'SELECT NOW() AS fecha_actual'
        );

        console.log('PostgreSQL conectado correctamente');
        console.log(resultado.rows[0]);

    } catch (error) {
        console.error('Error:', error.message);

    } finally {
        await pool.end();
    }
}

probarConexion();