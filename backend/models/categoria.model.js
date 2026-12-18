
const db = require('../config/database');

const obtenerCategorias = async () => {
    const resultado = await db.query(`
        SELECT
            id,
            nombre,
            descripcion,
            fecha_registro
        FROM categorias
        ORDER BY id DESC
    `);

    return resultado.rows;
};

const obtenerCategoriaPorId = async (id) => {
    const resultado = await db.query(
        'SELECT * FROM categorias WHERE id = $1',
        [id]
    );

    return resultado.rows[0] || null;
};

const crearCategoria = async (datos) => {
    const { nombre, descripcion } = datos;

    const resultado = await db.query(
        `INSERT INTO categorias
        (nombre, descripcion)
        VALUES ($1, $2)
        RETURNING *`,
        [nombre, descripcion]
    );

    return resultado.rows[0];
};

const actualizarCategoria = async (id, datos) => {
    const { nombre, descripcion } = datos;

    const resultado = await db.query(
        `UPDATE categorias
        SET nombre = $1,
            descripcion = $2
        WHERE id = $3
        RETURNING *`,
        [nombre, descripcion, id]
    );

    return resultado.rows[0] || null;
};

const eliminarCategoria = async (id) => {
    const resultado = await db.query(
        `DELETE FROM categorias
        WHERE id = $1
        RETURNING *`,
        [id]
    );

    return resultado.rows[0] || null;
};

module.exports = {
    obtenerCategorias,
    obtenerCategoriaPorId,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria
};
