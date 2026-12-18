
const productoModel = require('../models/producto.model');

const obtenerProductos = async (req, res) => {
    try {
        const productos = await productoModel.obtenerProductos();

        res.status(200).json({
            success: true,
            message: 'Productos obtenidos correctamente',
            data: productos
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener los productos',
            error: error.message
        });
    }
};

const obtenerProductoPorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'ID de producto inválido'
            });
        }

        const producto = await productoModel.obtenerProductoPorId(id);

        if (!producto) {
            return res.status(404).json({
                success: false,
                message: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            data: producto
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al consultar el producto',
            error: error.message
        });
    }
};

const crearProducto = async (req, res) => {
    try {
        const {
            nombre,
            descripcion,
            precio,
            stock,
            categoria_id
        } = req.body;

        if (!nombre || !nombre.trim()) {
            return res.status(400).json({
                success: false,
                message: 'El nombre del producto es obligatorio'
            });
        }

        if (nombre.trim().length > 150) {
            return res.status(400).json({
                success: false,
                message: 'El nombre no puede superar los 150 caracteres'
            });
        }

        if (precio === undefined || precio === null || precio === '') {
            return res.status(400).json({
                success: false,
                message: 'El precio es obligatorio'
            });
        }

        if (!Number.isFinite(Number(precio)) || Number(precio) < 0) {
            return res.status(400).json({
                success: false,
                message: 'El precio debe ser un número válido y no negativo'
            });
        }

        if (stock === undefined || stock === null || stock === '') {
            return res.status(400).json({
                success: false,
                message: 'El stock es obligatorio'
            });
        }

        if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
            return res.status(400).json({
                success: false,
                message: 'El stock debe ser un número entero no negativo'
            });
        }

        if (!Number.isInteger(Number(categoria_id)) || Number(categoria_id) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Debes seleccionar una categoría válida'
            });
        }

        const nuevoProducto = await productoModel.crearProducto({
            nombre: nombre.trim(),
            descripcion: descripcion?.trim() || '',
            precio: Number(precio),
            stock: Number(stock),
            categoria_id: Number(categoria_id)
        });

        res.status(201).json({
            success: true,
            message: 'Producto creado correctamente',
            data: nuevoProducto
        });

    } catch (error) {
        if (error.code === '23503') {
            return res.status(400).json({
                success: false,
                message: 'La categoría seleccionada no existe'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al crear el producto',
            error: error.message
        });
    }
};

const actualizarProducto = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            nombre,
            descripcion,
            precio,
            stock,
            categoria_id
        } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'ID de producto inválido'
            });
        }

        if (!nombre || !nombre.trim()) {
            return res.status(400).json({
                success: false,
                message: 'El nombre del producto es obligatorio'
            });
        }

        if (nombre.trim().length > 150) {
            return res.status(400).json({
                success: false,
                message: 'El nombre no puede superar los 150 caracteres'
            });
        }

        if (precio === undefined || precio === null || precio === '' ||
            !Number.isFinite(Number(precio)) || Number(precio) < 0) {
            return res.status(400).json({
                success: false,
                message: 'El precio debe ser un número válido y no negativo'
            });
        }

        if (stock === undefined || stock === null || stock === '' ||
            !Number.isInteger(Number(stock)) || Number(stock) < 0) {
            return res.status(400).json({
                success: false,
                message: 'El stock debe ser un entero no negativo'
            });
        }

        if (!Number.isInteger(Number(categoria_id)) || Number(categoria_id) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Debes seleccionar una categoría válida'
            });
        }

        const productoActualizado = await productoModel.actualizarProducto(
            id,
            {
                nombre: nombre.trim(),
                descripcion: descripcion?.trim() || '',
                precio: Number(precio),
                stock: Number(stock),
                categoria_id: Number(categoria_id)
            }
        );

        if (!productoActualizado) {
            return res.status(404).json({
                success: false,
                message: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Producto actualizado correctamente',
            data: productoActualizado
        });

    } catch (error) {
        if (error.code === '23503') {
            return res.status(400).json({
                success: false,
                message: 'La categoría seleccionada no existe'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al actualizar el producto',
            error: error.message
        });
    }
};

const eliminarProducto = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'ID de producto inválido'
            });
        }

        const productoEliminado = await productoModel.eliminarProducto(id);

        if (!productoEliminado) {
            return res.status(404).json({
                success: false,
                message: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Producto eliminado correctamente',
            data: productoEliminado
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al eliminar el producto',
            error: error.message
        });
    }
};

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};
