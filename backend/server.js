
require('dotenv').config();

const app = require('./app');
const pool = require('./config/database');

const PORT = process.env.PORT || 3001;

const iniciarServidor = async () => {
    try {
        await pool.query('SELECT NOW()');

        console.log('Conexión a PostgreSQL verificada correctamente');

        app.listen(PORT, () => {
            console.log('================================');
            console.log('       NOVACRUD API');
            console.log('================================');
            console.log(`Servidor iniciado en puerto ${PORT}`);
            console.log(`URL: http://localhost:${PORT}`);
            console.log(`API Productos: http://localhost:${PORT}/api/productos`);
            console.log(`API Categorías: http://localhost:${PORT}/api/categorias`);
            console.log('Estado: SERVIDOR ACTIVO');
            console.log('================================');
        });

    } catch (error) {
        console.error('No se pudo iniciar el servidor');
        console.error('Error:', error.message);
        process.exit(1);
    }
};

iniciarServidor();
