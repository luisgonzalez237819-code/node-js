require('dotenv').config();

const app = require('./app');
const pool = require('./config/database');

const PORT = process.env.PORT || 3001;

const iniciarServidor = async () => {
    try {
        await pool.query('SELECT NOW()');

        console.log('Conexion a PostgreSQL verificada correctamente');

        app.listen(PORT, '0.0.0.0', () => {
            console.log('================================');
            console.log('       NOVACRUD API');
            console.log('================================');
            console.log(`Servidor iniciado en puerto ${PORT}`);
            console.log('Estado: SERVIDOR ACTIVO');
            console.log('================================');
        });

    } catch (error) {
        console.error('No se pudo iniciar el servidor:');
        console.error(error);
        process.exit(1);
    }
};

iniciarServidor();