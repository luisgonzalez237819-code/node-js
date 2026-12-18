
const db = require('../config/database');

const obtenerProductos = async () => {
    const resultado = await db.query(`
        SELECT 
            p.id,
            p.nombre,
            p.descripcion,
            p.precio,
            p.stock,
            p.categoria_id,
            c.nombre AS categoria,
            p.fecha_registro
        FROM productos p
        LEFT JOIN categorias c 
            ON p.categoria_id = c.id
        ORDER BY p.id DESC
    `);

    return resultado.rows;
};

const obtenerProductoPorId = async (id) => {
    const resultado = await db.query(
        `SELECT * FROM productos WHERE id = $1`,
        [id]
    );

    return resultado.rows[0] || null;
};

const crearProducto = async (datos) => {
    const {
        nombre,
        descripcion,
        precio,
        stock,
        categoria_id
    } = datos;

    const resultado = await db.query(
        `INSERT INTO productos
        (nombre, descripcion, precio, stock, categoria_id)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [nombre, descripcion, precio, stock, categoria_id]
    );

    return resultado.rows[0];
};

const actualizarProducto = async (id, datos) => {
    const {
        nombre,
        descripcion,
        precio,
        stock,
        categoria_id
    } = datos;

    const resultado = await db.query(
        `UPDATE productos
        SET nombre = $1,
            descripcion = $2,
            precio = $3,
            stock = $4,
            categoria_id = $5
        WHERE id = $6
        RETURNING *`,
        [nombre, descripcion, precio, stock, categoria_id, id]
    );

    return resultado.rows[0] || null;
};

const eliminarProducto = async (id) => {
    const resultado = await db.query(
        `DELETE FROM productos
        WHERE id = $1
        RETURNING *`,
        [id]
    );

    return resultado.rows[0] || null;
};

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};
